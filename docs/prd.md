# AI-Powered Scheme Recommendation Chat System Requirements Document

## 1. Application Name
AI-Powered Scheme Recommendation Chat System\n
## 2. Application Description
An AI-driven conversational web application that enables users to interact in multiple Indian languages through a WhatsApp-style chat interface. Users can upload mock Aadhaar ID documents, and the system extracts demographic information using OCR and NLP technology to recommend eligible central government schemes. The application demonstrates an automated form-filling workflow with multilingual support across7 Indian languages.

## 3. Core Features

### 3.1 Multilingual Chat Interface
- WhatsApp-style conversational layout
- Support for 7 Indian languages: English, Hindi, Telugu, Tamil, Marathi, Bengali, Kannada
- Automatic language detection from user messages
- Language preference persistence throughout session
- Text messaging, image upload, and quick reply buttons
- RTL/LTR language support\n
### 3.2 Document Upload & Processing
- Accept mock Aadhaar ID image upload (JPG/PNG, max 5MB)
- Temporary storage with auto-deletion after 60 seconds
- OCR extraction of key fields: name, DOB, age, gender, masked Aadhaar number, address, state, district, PIN code
- Output structured data in user's selected language

### 3.3 Scheme Recommendation Engine
- Filter and recommend central government schemes based on:
  - Age and gender
  - Location (state, district)
  - Income level (if provided)
  - General eligibility criteria
- Display top matching schemes with reasoning
- Multilingual scheme descriptions and eligibility information

### 3.4 Automated Application Workflow\n- Auto-fill mock application forms using extracted data
- Step-by-step progress display in user's language
- Simulated form submission\n- Generate mock application ID upon completion

### 3.5 Data Security
- Aadhaar number masking (XXXX-XXXX-1234 format)
- Immediate image deletion after extraction
- HTTPS encryption
- Temporary data storage only

## 4. Technical Implementation

### 4.1 Frontend Technology
- React / Next.js framework
- Tailwind CSS for styling
- Multilingual UI components
- Chat bubble interface
\n### 4.2 Backend Architecture
- Node.js + Express server
- API endpoints:\n  - POST /upload-aadhaar\n  - POST /extract
  - GET /recommend?profileId=...
  - POST /apply-demo
  - GET /task-status/:id

### 4.3 OCR & Language Processing
- Primary: Google Vision API
- Fallback: Tesseract OCR
- Language detection using fastText / spaCy\n- Translation API for dynamic content
- Pre-translated static content stored in JSON files

### 4.4 Data Storage
- SQLite/MongoDB for:
  - Mock scheme dataset
  - User profiles
  - Language selections
  - Demo form submissions

## 5. User Workflow
1. User opens chat interface and selects preferred language
2. System auto-detects language from user messages
3. User uploads mock Aadhaar image\n4. System extracts and displays demographic information in selected language
5. System recommends eligible government schemes
6. User selects a scheme to apply
7. Automated workflow demonstrates form auto-fill and submission
8. System returns mock application ID

## 6. Performance Requirements
- OCR + extraction: < 5 seconds\n- Language detection: < 150ms
- Translation processing: < 300ms
- Field extraction accuracy: 90%
- Complete demo workflow: < 3 minutes\n
## 7. Design Style
- Color scheme: Professional blue and white palette with green accents for success states, maintaining government portal aesthetic while ensuring accessibility
- Layout: WhatsApp-inspired chat interface with left-aligned bot messages and right-aligned user messages, card-based scheme display\n- Visual elements: Rounded corners (8px radius), subtle shadows for depth, clean sans-serif typography, language selector dropdown in header
- Interactive feedback: Typing indicators, message delivery status, smooth transitions between conversation states
- Responsive design: Mobile-first approach with tablet and desktop optimization