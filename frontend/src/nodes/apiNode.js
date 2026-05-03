// apiNode.js - Make API calls

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ApiNode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || '');

  const config = {
    title: '🌐 API Call',
    content: () => (
      <div>
        <div style={{ marginBottom: '8px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '11px', color: '#fff' }}>
            Method:
          </label>
          <select 
            value={method} 
            onChange={(e) => setMethod(e.target.value)}
            style={{
              width: '100%',
              padding: '6px',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '4px',
              fontSize: '12px',
              background: 'rgba(255,255,255,0.9)'
            }}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '11px', color: '#fff' }}>
            URL:
          </label>
          <input 
            type="text" 
            value={url} 
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://api.example.com"
            style={{
              width: '100%',
              padding: '6px',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '4px',
              fontSize: '12px',
              background: 'rgba(255,255,255,0.9)'
            }}
          />
        </div>
      </div>
    ),
    handles: {
      inputs: [
        { id: 'body', label: 'Body', top: '70%' }
      ],
      outputs: [
        { id: 'response', label: 'Response', top: '40%' },
        { id: 'error', label: 'Error', top: '70%' }
      ]
    },
    style: {
      background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      color: '#fff',
      border: 'none',
      minWidth: '220px'
    }
  };

  return <BaseNode id={id} data={data} config={config} />;
};
