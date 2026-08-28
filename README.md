# DOCSHIELD — AI-Powered Cross-Document Fraud & Consistency Intelligence Platform

> **"Trust Every Document."**  
> DocShield transforms scattered document sets (Salary Slips, Bank Statements, Identity Proofs, Loan Applications, Employment Certificates) into verified cross-document intelligence — detecting hidden inconsistencies, financial inflation, entity variations, and timeline conflicts before they become costly decisions.

---

## 🚀 Key Problem Solved

Organizations process thousands of documents daily. Individual documents often pass isolated checks, but collectively contain major contradictions:

- **DOCUMENT 1 (Salary Slip)**: Net Income = ₹85,000 / month
- **DOCUMENT 2 (Loan Application)**: Declared Income = ₹1,85,000 / month (+118% inflation)
- **DOCUMENT 3 (HDFC Bank Statement)**: Verified Payroll Credit = ₹84,500 / month

**DocShield automatically ingests, classifies, extracts, normalizes, and compares all case documents together to expose these cross-document anomalies with evidence-backed reasoning.**

---

## 🛠️ Architecture & Tech Stack

### Frontend
- **Framework**: React.js (Vite) + React Router v6
- **Styling**: Tailwind CSS (Dark-First Security Operations Center Aesthetic)
- **Components & Visuals**: Lucide React Icons, Recharts, SVG Entity Knowledge Graph
- **Client**: Axios API Client

### Backend
- **Runtime**: Node.js + Express.js
- **Database**: MongoDB with Mongoose (with automated in-memory fallback mode)
- **AI Engine**: Google Gemini API (`@google/generative-ai`)
- **Authentication**: JWT & bcrypt password hashing
- **Security & Uploads**: Multer, Helmet, CORS, Zod validation

---

## 🌟 Core Application Features

1. **Multi-Document Ingestion & Pipeline UI**: Supports PDF, PNG, JPG, JPEG with real-time stage execution tracking (`INGEST` → `CLASSIFY` → `EXTRACT` → `NORMALIZE` → `CROSS-CHECK` → `SCORE` → `REPORT`).
2. **AI Document Classifier**: Classifies into 12 document categories (`IDENTITY`, `SALARY_SLIP`, `BANK_STATEMENT`, `LOAN_APPLICATION`, `EMPLOYMENT_DOCUMENT`, `ADDRESS_PROOF`, etc.).
3. **Structured OCR Extraction**: Schema validation with sensitive data masking (`XXXX XXXX 4821`).
4. **Entity Normalization Engine**: Capitalization, white space, currencies (₹/$), date formats (ISO), address matching, and corporate entity variations.
5. **Cross-Document Anomaly Detection**:
   - Salary Mismatch (Declared vs Verified Payroll)
   - Employer Entity Variations
   - Employment Timeline & Tenure Conflicts
   - Address Variance across identity and application forms
6. **Transparent Risk Engine**: 0–100 Risk Score calculation with levels (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`).
7. **Evidence Inspector**: Side-by-side comparative inspection showing Source A vs Source B, delta, confidence, AI explanation, and recommended actions.
8. **Interactive Knowledge Graph**: Graph visualizer mapping `PERSON → OWNS → DOCUMENT`, `PERSON → WORKS_AT → EMPLOYER`, `PERSON → HAS_ACCOUNT → BANK`.
9. **Document Timeline**: Event chronology flagging timeline contradictions.
10. **Official AI Investigation Report**: One-click summary report generation and text/markdown export.
11. **Built-in Live Demo (`DS-1042`)**: Instant hackathon demo case for subject *Rahul Kumar* with 6 documents, pre-computed anomalies, and knowledge graph.

---

## 📦 Installation & Setup

### 1. Backend Setup
```bash
cd backend
npm install
npm run start
```
Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/docshield
JWT_SECRET=docshield_super_secure_jwt_secret_key_2026
GEMINI_API_KEY=your_gemini_api_key_here
CLIENT_URL=http://localhost:5173
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## ⚡ Hackathon Live Demo Flow (3-Minute Presentation)

1. Open `http://localhost:5173`
2. Click **"Try Live Demo"** (loads Case `DS-1042` - Subject: *Rahul Kumar*).
3. Inspect **Overview**: See Risk Score **78 / 100 HIGH RISK** and the Top 3 anomaly callouts.
4. Navigate to **Anomalies**: Click **"View Evidence"** on *Salary Mismatch* to view the side-by-side comparison (₹85,000 Salary Slip vs ₹1,85,000 Loan Form).
5. Switch to **Knowledge Graph**: Click entity nodes to inspect connected relationships.
6. Open **Report**: Click **"Download Report"** to export the official audit trail.

---

## 🛡️ Security Notes
- No Gemini API keys are exposed to the client bundle.
- Sensitive document identifiers are masked automatically before UI rendering.
- Environment variables are isolated inside `backend/.env`.
