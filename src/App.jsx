import React from 'react';
import Modal from './Modal';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>React Modal with Lifecycle Methods</h1>
      <Modal>
        <h2>Modal Title</h2>
        <p>This is a modal window implemented using class components and lifecycle methods.</p>
        <p>You can close it by:</p>
        <ul>
          <li>Clicking the X button</li>
          <li>Clicking outside the modal</li>
          <li>Pressing the Escape key</li>
        </ul>
      </Modal>
    </div>
  );
}

export default App;