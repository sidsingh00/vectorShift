// transformNode.js - Transform/Process data

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'uppercase');

  const config = {
    title: '🔄 Transform',
    content: () => (
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '11px', color: '#fff' }}>
          Operation:
        </label>
        <select 
          value={operation} 
          onChange={(e) => setOperation(e.target.value)}
          style={{
            width: '100%',
            padding: '6px',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '4px',
            fontSize: '12px',
            background: 'rgba(255,255,255,0.9)'
          }}
        >
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim</option>
          <option value="reverse">Reverse</option>
        </select>
      </div>
    ),
    handles: {
      inputs: [{ id: 'input', label: 'Input' }],
      outputs: [{ id: 'output', label: 'Output' }]
    },
    style: {
      background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      color: '#fff',
      border: 'none'
    }
  };

  return <BaseNode id={id} data={data} config={config} />;
};
