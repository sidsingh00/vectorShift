// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const config = {
    title: '🤖 LLM',
    content: () => (
      <div style={{ textAlign: 'center', padding: '10px 0' }}>
        <span style={{ color: '#fff', fontSize: '11px' }}>
          Large Language Model
        </span>
      </div>
    ),
    handles: {
      inputs: [
        { id: 'system', label: 'System', top: '33%' },
        { id: 'prompt', label: 'Prompt', top: '66%' }
      ],
      outputs: [
        { id: 'response', label: 'Response' }
      ]
    },
    style: {
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      color: '#fff',
      border: 'none',
      minWidth: '180px'
    }
  };

  return <BaseNode id={id} data={data} config={config} />;
}
