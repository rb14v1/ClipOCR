import boto3
import os
from dotenv import load_dotenv
from io import BytesIO
from collections import OrderedDict

load_dotenv()

def extract_text_from_image(file):
    textract = boto3.client(
        'textract',
        aws_access_key_id=os.getenv('AWS_ACCESS_KEY'),
        aws_secret_access_key=os.getenv('AWS_SECRET_KEY'),
        region_name='us-east-1'
    )

    # Read image bytes
    image_bytes = BytesIO(file.read()).getvalue()

    # Run Textract on the document
    response = textract.analyze_document(
        Document={'Bytes': image_bytes},
        FeatureTypes=['FORMS']
    )

    blocks = response['Blocks']
    key_map = {}
    value_map = {}
    block_map = {}

    # Build all block maps
    for block in blocks:
        block_id = block['Id']
        block_map[block_id] = block
        if block['BlockType'] == 'KEY_VALUE_SET':
            if 'KEY' in block.get('EntityTypes', []):
                key_map[block_id] = block
            else:
                value_map[block_id] = block

    def get_text(block):
        """Extract readable text from word & checkbox elements."""
        text = ''
        if not block or 'Relationships' not in block:
            return text
        for rel in block['Relationships']:
            if rel['Type'] == 'CHILD':
                for cid in rel['Ids']:
                    word = block_map[cid]
                    if word['BlockType'] == 'WORD':
                        text += word['Text'] + ' '
                    elif word['BlockType'] == 'SELECTION_ELEMENT':
                        if word['SelectionStatus'] == 'SELECTED':
                            text += '☑ '
        return text.strip()

    def find_value_block(key_block):
        """Find the VALUE block associated with a KEY block."""
        if 'Relationships' in key_block:
            for rel in key_block['Relationships']:
                if rel['Type'] == 'VALUE':
                    for vid in rel['Ids']:
                        if vid in value_map:
                            return value_map[vid]
        return None

    # Ordered dictionary to preserve extraction order
    ordered_key_values = OrderedDict()

    for block in blocks:
        if block['BlockType'] == 'KEY_VALUE_SET' and 'KEY' in block.get('EntityTypes', []):
            key_text = get_text(block)
            value_block = find_value_block(block)
            value_text = get_text(value_block)
            
            # ✅ Only include keys that have non-empty values
            if key_text and value_text.strip():
                ordered_key_values[key_text] = value_text.strip()

    # Convert OrderedDict to normal dict for JSON serialization
    return dict(ordered_key_values)
