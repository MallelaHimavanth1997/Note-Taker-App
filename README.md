# 📝 Note Taker App

A simple full-stack note-taking application built with React and FastAPI.

## 🏗️ Project Structure

```
Note Taker App/
├── backend/
│   ├── main.py              # FastAPI application
│   └── requirements.txt     # Python dependencies
└── frontend/
    ├── package.json         # Node.js dependencies
    ├── public/
    │   └── index.html       # HTML template
    └── src/
        ├── index.js         # React entry point
        ├── App.js           # Main React component
        └── App.css          # Styles
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- Node.js 14 or higher
- npm or yarn

### Backend Setup (Terminal 1)

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```

   The backend will run at: **http://localhost:8000**

### Frontend Setup (Terminal 2)

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The frontend will open automatically at: **http://localhost:3000**

## ✨ Features

- **Add Notes**: Type a note and click "Add Note" to save it
- **View Notes**: All notes are displayed in a list with auto-generated IDs
- **Real-time Updates**: The list refreshes automatically after adding a note
- **In-Memory Storage**: Notes are stored in memory (they will be lost when the server restarts)
- **CORS Enabled**: Frontend and backend communicate seamlessly

## 🔧 How It Works

### Backend (FastAPI)
- **GET /notes**: Returns all notes as JSON
- **POST /notes**: Accepts a note with `text` field and returns the created note with an auto-generated `id`
- CORS middleware allows requests from http://localhost:3000

### Frontend (React)
- Fetches notes on component load using `useEffect`
- Form to add new notes via POST request
- Automatically refreshes the list after adding a note
- Clean, modern UI with gradient background

## 📚 API Endpoints

### GET /notes
Returns all notes.

**Response:**
```json
[
  { "id": 1, "text": "My first note" },
  { "id": 2, "text": "Another note" }
]
```

### POST /notes
Creates a new note.

**Request:**
```json
{
  "text": "My new note"
}
```

**Response:**
```json
{
  "id": 3,
  "text": "My new note"
}
```

## 🎓 Learning Points

This project demonstrates:
- Building a REST API with FastAPI
- Setting up CORS for cross-origin requests
- Creating a React frontend with hooks (`useState`, `useEffect`)
- Making HTTP requests with the Fetch API
- Full-stack integration between frontend and backend
- In-memory data storage (backend)

## 🛑 Stopping the Servers

- **Backend**: Press `Ctrl+C` in the terminal running uvicorn
- **Frontend**: Press `Ctrl+C` in the terminal running npm start

---

**Note**: This is a training project. Notes are stored in memory and will be lost when the backend server restarts. For a production app, you would use a proper database!
