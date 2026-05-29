# WriteSpace

A modern, full-featured Rich Text Editor built with the MERN Stack, inspired by Notion, Medium, and Google Docs.

WriteSpace provides a clean writing experience with autosave, document management, publishing workflows, image uploads, version history, and a responsive user interface.

---

## 🚀 Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Secure Password Hashing

### Rich Text Editing

* Bold
* Italic
* Underline
* Headings
* Bullet Lists
* Numbered Lists
* Blockquotes
* Code Blocks
* Links
* Images
* Tables
* Text Alignment
* Undo / Redo

### Document Management

* Create Documents
* Edit Documents
* Delete Documents
* Draft Mode
* Publish / Unpublish
* Autosave
* Search Documents
* Tags & Categories

### Advanced Features

* Version History
* Reading Time Calculation
* Word Count
* Public Articles
* Responsive Design
* Cloudinary Image Uploads

---

# 📸 Screenshots

## Home Page

![Home Page](./screenshots/home.png)

Modern landing page introducing the platform and encouraging users to start writing.

---

## Dashboard

![Dashboard](./screenshots/dashboard.png)

Manage all documents from a centralized dashboard with search, filters, drafts, and published articles.

---

## Rich Text Editor

![Text Editor](./screenshots/texteditor.png)

A powerful TipTap-powered editor with formatting tools, autosave, image support, and publishing capabilities.

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Tailwind CSS
* React Router
* TanStack Query
* Framer Motion
* TipTap Editor

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

## Integrations

* Cloudinary
* MongoDB Atlas
* Render
* Vercel

---

# 📂 Project Structure

```bash
rich-text-editor-mern/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── src/
│   ├── uploads/
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/Abdullah-Niaz/writespace.git
```

```bash
cd writespace
```

---

## Backend Setup

```bash
cd server
npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Run Backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd client
npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

Run Frontend

```bash
npm run dev
```

---

# 🔄 Autosave Workflow

```text
User Types
     ↓
TipTap Editor Updates
     ↓
Debounced Timer
     ↓
API Request
     ↓
MongoDB Update
     ↓
Version Snapshot
     ↓
Autosaved
```

---

# 🔒 Security

* JWT Authentication
* Password Hashing with bcrypt
* Helmet Security Headers
* Rate Limiting
* CORS Protection
* Input Validation
* XSS Prevention
* HTML Sanitization

---

## Database

MongoDB Atlas

---

# 🔮 Future Improvements

* Real-time Collaboration
* AI Writing Assistant
* Markdown Export
* PDF Export
* Document Sharing
* Team Workspaces
* Templates
* Collaborative Cursors
* Offline Editing

---

# 👨‍💻 Author

**Abdullah Niaz**

Computer Science Graduate | MERN Stack Developer | Full Stack Developer

GitHub: https://github.com/Abdullah-Niaz

LinkedIn: https://linkedin.com/in/abdullah-niaz

---

⭐ If you found this project helpful, consider giving it a star.
