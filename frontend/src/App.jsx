/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App */
import { useEffect, useState } from 'react';
// ... other imports
import { Outlet, Link } from 'react-router-dom'; // Import Link here

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    //fetch('http://localhost:3000/api/message')
    fetch('http://3.208.15.203:3000/api/message')
      .then(response => response.json())
      .then(data => setMessage(data.message));
  }, []);

  return <> {/* This is the wrapping fragment */}
    <h1>My Fullstack App</h1>
    <hr />
    
    <p>{message}</p>
    
    <hr />
    <Outlet />
    <nav>
      <Link to='/'>Home</Link> | <Link to='about'>About</Link>
    </nav>
  </>;
}

export default App;

