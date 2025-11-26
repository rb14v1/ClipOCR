
# ClipOCR – Handwriting & Form OCR Extraction

### Transform Handwritten Text & Form Inputs into Clean Digital Output Using AWS Textract
---

## 📸 **Architecture Diagram**


![ClipOCR Architecture](./ClipOCR_flowchart.png)


---

## 🚀 **Project Overview**

ClipOCR is a full-stack OCR application built with:

* **React (Vite)** – Frontend UI
* **Python (Flask/FastAPI)** – Backend API
* **AWS Textract** – OCR extraction engine

Users can upload an image (handwritten notes, form fields, documents, etc.), and the system extracts the text using AWS Textract.
The extracted text is displayed in a clean UI with options to:

✔ Edit text
✔ Copy to clipboard
✔ Download as excel

---



## 🧱 **Project Architecture**

```
┌──────────────────────────┐
│        React UI          │
│  - Upload Image          │
│  - Preview Image         │
│  - Display OCR Results   │
│  - Export Excel          │
└──────────────┬───────────┘
               │ HTTP POST /extract  
               ▼
┌──────────────────────────┐
│    Python Backend API    │
│  - Accept file upload    │
│  - Call AWS Textract     │
│  - Extract text/fields   │
│  - Return structured JSON│
└──────────────┬───────────┘
               │
               ▼
┌──────────────────────────┐
│      AWS Textract        │
│  - FORM extraction       │
│  - Word detection        │
│  - Key-Value pairs       │
└──────────────────────────┘
```

---

## 🗂 **Folder Structure**

```
ClipOCR/
│
├── backend/
│   ├── app.py
│   ├── textract_helper.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── components/
│   │   │   ├── UploadCard.jsx
│   │   │   └── ExtractResult.jsx
│   │   └── styles/
│   │       └── App.css
│   └── index.html
│
└── ClipOCR_flowchart.png
```

---

## ⚙️ **Backend Setup (Python)**

### 1️⃣ Install dependencies

```
cd backend
pip install -r requirements.txt
```

### 2️⃣ Add your AWS credentials in `.env`

```
AWS_ACCESS_KEY=YOUR_KEY
AWS_SECRET_KEY=YOUR_SECRET
AWS_REGION=us-east-1
```

### 3️⃣ Start backend server

```
python app.py
```

---

## 🌐 **API Routes**

### **POST `/extract`**

Upload image → Returns extracted OCR JSON.

#### Request

```
Content-Type: multipart/form-data
Body: image=<file>
```

#### Response Example

```json
{
  "First Name": "Paula",
  "Last Name": "Butler",
  "Email": "info@example.com",
  "Address": "Benyons Grove 715",
  "Checkbox Selected": "☑"
}
```

---

## 🎨 **Frontend Setup (React + Vite)**

### 1️⃣ Install dependencies

```
cd frontend
npm install
```

### 2️⃣ Start frontend

```
npm run dev
```

---

## **Tech Stack**

| Layer           | Technology              |
| --------------- | ----------------------- |
| Frontend        | React (Vite), CSS       |
| Backend         | Python Flask            |
| OCR Engine      | AWS Textract            |
| xlsx Generation | XLSX                    |

