import React from 'react';
import FanbaseWidget from 'fanbase-swap';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className='flex justify-center'>
        <div className='widget'>
          <FanbaseWidget
            appId='YOUR_APP_KEY' // App key from plan.fanbase.io
            chainId={42161} // Network shown first: Arbitrum
          />
        </div>
      </div>
    </div>
  );
}

export default App;