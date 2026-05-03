// combineNode.js - Combine multiple inputs

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const CombineNode = ({ id, data }) => {
  const [separator, setSeparator] = useState(data?.separator || ' ');

  const config = {
    title: '🔗 Combine',
    content: () => (
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '11px', color: '#fff' }}>
          Separator:
        </label>
        <input 
          type="text" 
          value={separator} 
          onChange={(e) => setSeparator(e.target.value)}
          placeholder="e.g., space, comma"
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
    ),
    handles: {
      inputs: [
        { id: 'input1', label: 'Input 1', top: '33%' },
        { id: 'input2', label: 'Input 2', top: '50%' },
        { id: 'input3', label: 'Input 3', top: '66%' }
      ],
      outputs: [{ id: 'output', label: 'Combined' }]
    },
    style: {
      background: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
      color: '#fff',
      border: 'none'
    }
  };

  return <BaseNode id={id} data={data} config={config} />;
};
