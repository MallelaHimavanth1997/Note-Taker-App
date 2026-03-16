import React, { useState, useEffect } from 'react';
import './App.css';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [currentUser, setCurrentUser] = useState('');
  
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [loading, setLoading] = useState(false);

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('username');
    if (token && savedUser) {
      setIsAuthenticated(true);
      setCurrentUser(savedUser);
      fetchNotes();
    }
  }, []);

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.access_token);
        localStorage.setItem('username', data.username);
        setIsAuthenticated(true);
        setCurrentUser(data.username);
        fetchNotes();
      } else {
        const error = await response.json();
        alert(error.detail || 'Registration failed!');
      }
    } catch (error) {
      console.error('Error registering:', error);
      alert('Registration failed. Make sure the backend is running!');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.access_token);
        localStorage.setItem('username', data.username);
        setIsAuthenticated(true);
        setCurrentUser(data.username);
        fetchNotes();
      } else {
        alert('Login failed! Check your credentials.');
      }
    } catch (error) {
      console.error('Error logging in:', error);
      alert('Login failed. Make sure the backend is running!');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setIsAuthenticated(false);
    setCurrentUser('');
    setNotes([]);
  };

  const fetchNotes = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/notes`, {
        headers: getAuthHeaders(),
      });
      
      if (response.ok) {
        const data = await response.json();
        setNotes(data);
      } else if (response.status === 401) {
        handleLogout();
      }
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const addNote = async (e) => {
    e.preventDefault();
    
    if (!noteText.trim()) {
      alert('Please enter some text for your note!');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/notes`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ text: noteText }),
      });

      if (response.ok) {
        setNoteText('');
        await fetchNotes();
      } else {
        alert('Failed to add note!');
      }
    } catch (error) {
      console.error('Error adding note:', error);
      alert('Failed to add note.');
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditText(note.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const saveEdit = async (noteId) => {
    if (!editText.trim()) {
      alert('Note cannot be empty!');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/notes/${noteId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ text: editText }),
      });

      if (response.ok) {
        setEditingId(null);
        setEditText('');
        await fetchNotes();
      } else {
        alert('Failed to update note!');
      }
    } catch (error) {
      console.error('Error updating note:', error);
      alert('Failed to update note.');
    }
  };

  const deleteNote = async (noteId) => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/notes/${noteId}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      if (response.ok) {
        await fetchNotes();
      } else {
        alert('Failed to delete note!');
      }
    } catch (error) {
      console.error('Error deleting note:', error);
      alert('Failed to delete note.');
    }
  };

  // Login/Register UI
  if (!isAuthenticated) {
    return (
      <div className="App">
        <div className="auth-container">
          <h1>📝 Note Taker App</h1>
          
          <div className="auth-tabs">
            <button 
              className={showLogin ? 'tab active' : 'tab'}
              onClick={() => setShowLogin(true)}
            >
              Login
            </button>
            <button 
              className={showLogin ? 'tab' : 'tab active'}
              onClick={() => setShowLogin(false)}
            >
              Register
            </button>
          </div>

          {showLogin ? (
            <form onSubmit={handleLogin} className="auth-form">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="auth-form">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? 'Registering...' : 'Register'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // Main App UI (after login)
  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1>📝 Note Taker App</h1>
          <div className="user-info">
            <span>Welcome, {currentUser}!</span>
            <button onClick={handleLogout} className="logout-button">Logout</button>
          </div>
        </div>
        
        {/* Add Note Form */}
        <form onSubmit={addNote} className="note-form">
          <input
            type="text"
            placeholder="Enter your note here..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            className="note-input"
            disabled={loading}
          />
          <button type="submit" className="add-button" disabled={loading}>
            {loading ? 'Adding...' : 'Add Note'}
          </button>
        </form>

        {/* Notes List */}
        <div className="notes-list">
          <h2>Your Notes ({notes.length})</h2>
          {notes.length === 0 ? (
            <p className="empty-message">No notes yet. Add your first note above!</p>
          ) : (
            <ul>
              {notes.map((note) => (
                <li key={note.id} className="note-item">
                  {editingId === note.id ? (
                    <>
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="edit-input"
                      />
                      <div className="note-actions">
                        <button onClick={() => saveEdit(note.id)} className="save-btn">Save</button>
                        <button onClick={cancelEdit} className="cancel-btn">Cancel</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="note-content">
                        <span className="note-id">#{note.id}</span>
                        <span className="note-text">{note.text}</span>
                      </div>
                      <div className="note-actions">
                        <button onClick={() => startEdit(note)} className="edit-btn">Edit</button>
                        <button onClick={() => deleteNote(note.id)} className="delete-btn">Delete</button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
