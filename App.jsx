import React, { useState, useEffect } from 'react';

function App() {
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState('idle');
  const [userText, setUserText] = useState('');

  useEffect(() => {
    setPhase('processing');

    const timer = setTimeout(() => {
      setPhase('done');
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [score]);

  useEffect(() => {
    document.title = `Score: ${score}`;
  }, [score]);

  const increaseScore = () => {
    setScore(prevScore => prevScore + 1);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '1.5rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1>React Hooks Demo</h1>

      <div style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px' }}>
        <h2>Counter Demo</h2>
        <p>Score: <strong>{score}</strong></p>
        <p>Phase: <strong>{phase}</strong></p>
        <button 
          onClick={increaseScore}
          style={{ padding: '0.5rem 1rem', fontSize: '1rem', cursor: 'pointer' }}
        >
          Increase Score
        </button>
      </div>

      <div style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px' }}>
        <h2>Input Demo</h2>
        <input 
          type="text" 
          value={userText}
          onChange={(e) => setUserText(e.target.value)}
          placeholder="Enter your message..."
          style={{ padding: '0.5rem', fontSize: '1rem', width: '100%', boxSizing: 'border-box' }}
        />
        <p>You entered: <strong>{userText || 'nothing yet'}</strong></p>
      </div>
    </div>
  );
}

export default App;
