// delayNode.js - Add delay/timing control

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DelayNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || 1000);

  const config = {
    title: '⏱️ Delay',
    content: () => (
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '11px', color: '#fff' }}>
          Delay (ms):
        </label>
        <input 
          type="number" 
          value={delay} 
          onChange={(e) => setDelay(e.target.value)}
          min="0"
          step="100"
          style={{
            width: '100%',
            padding: '6px',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '4px',
            fontSize: '12px',
            background: 'rgba(255,255,255,0.9)'
          }}
        />
        <div style={{ fontSize: '10px', marginTop: '4px', opacity: 0.8 }}>
          {(delay / 1000).toFixed(2)} seconds
        </div>
      </div>
    ),
    handles: {
      inputs: [{ id: 'input', label: 'Input' }],
      outputs: [{ id: 'output', label: 'Output' }]
    },
    style: {
      background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
      color: '#fff',
      border: 'none'
    }
  };

  return <BaseNode id={id} data={data} config={config} />;
};
