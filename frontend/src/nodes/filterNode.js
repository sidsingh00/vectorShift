// filterNode.js - Filter data based on conditions

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'contains');

  const config = {
    title: '🔍 Filter',
    content: () => (
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '11px', color: '#fff' }}>
          Condition:
        </label>
        <select 
          value={condition} 
          onChange={(e) => setCondition(e.target.value)}
          style={{
            width: '100%',
            padding: '6px',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '4px',
            fontSize: '12px',
            background: 'rgba(255,255,255,0.9)'
          }}
        >
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts With</option>
          <option value="endsWith">Ends With</option>
        </select>
      </div>
    ),
    handles: {
      inputs: [
        { id: 'input', label: 'Input', top: '40%' },
        { id: 'criteria', label: 'Criteria', top: '70%' }
      ],
      outputs: [
        { id: 'match', label: 'Match', top: '40%' },
        { id: 'noMatch', label: 'No Match', top: '70%' }
      ]
    },
    style: {
      background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      color: '#333',
      border: 'none'
    }
  };

  return <BaseNode id={id} data={data} config={config} />;
};
