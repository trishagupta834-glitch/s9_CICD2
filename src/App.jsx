import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRegistration, setIsRegistration] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Close modals when pressing Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setIsRegistration(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  // Number key navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if user is typing in an input field
      if (e.target.tagName === 'INPUT') return;

      if (!isLoggedIn) {
        if (e.key === '1') {
          setIsRegistration(false);
          setIsOpen(true);
        }
        if (e.key === '2') {
          setIsOpen(false);
          setIsRegistration(true);
        }
      }

      // Logout with 3 only when logged in
      if (isLoggedIn && e.key === '3') {
        setIsLoggedIn(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLoggedIn, isOpen, isRegistration]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setIsOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return (
      <div className="dashboard">
        <h1>Welcome to Dashboard</h1>
        <p>You are now logged in!</p>
        <button onClick={handleLogout}>Logout</button>

        <div style={{ marginTop: '2rem' }}>
          <h2>Controls (keyboard)</h2>
          <p>Press <strong>3</strong> anytime to log out</p>

          <h2>Some dashboard features</h2>
          <ul>
            <li>Your profile</li>
            <li>Settings</li>
            <li>Recent activity</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="instructions">
        <h2>Keyboard controls:</h2>
        <ul>
          <li><strong>1</strong> → Open Login</li>
          <li><strong>2</strong> → Open Registration</li>
          <li><strong>Esc</strong> → Close modal</li>
        </ul>
      </div>

      <button onClick={() => { setIsRegistration(false); setIsOpen(true); }}>
        1 – Login
      </button>
      <button onClick={() => { setIsOpen(false); setIsRegistration(true); }}>
        2 – Register
      </button>

      {(isOpen || isRegistration) && (
        <div className="overlay">
          <div className="modal">
            {isOpen && (
              <>
                <h2>Login</h2>
                <input type="text" placeholder="Username" autoFocus />
                <br />
                <input type="password" placeholder="Password" />
                <div className="actions">
                  <button onClick={() => setIsOpen(false)}>Cancel</button>
                  <button onClick={handleLogin}>Login</button>
                </div>
              </>
            )}

            {isRegistration && (
              <>
                <h2>Registration</h2>
                <input type="text" placeholder="Username" autoFocus />
                <br />
                <input type="password" placeholder="Password" />
                <div className="actions">
                  <button onClick={() => setIsRegistration(false)}>Cancel</button>
                  <button onClick={() => alert('Registration not implemented yet')}>Register</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default App;