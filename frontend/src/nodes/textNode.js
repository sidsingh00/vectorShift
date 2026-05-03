// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [dimensions, setDimensions] = useState({ width: 250, height: 100 });
  const textareaRef = useRef(null);

  // Extract variables from text (e.g., {{variable}})
  const extractVariables = (text) => {
    const regex = /\{\{(\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*)\}\}/g;
    const matches = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      const varName = match[1].trim();
      if (!matches.includes(varName)) {
        matches.push(varName);
      }
    }
    return matches;
  };

  const variables = extractVariables(currText);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
    adjustSize(e.target);
  };

  // Adjust the size of the node based on text content
  const adjustSize = (element) => {
    if (element) {
      const minWidth = 250;
      const minHeight = 100;
      const padding = 60; // Account for padding and borders
      
      // Calculate width based on longest line
      const lines = element.value.split('\n');
      const maxLineLength = Math.max(...lines.map(line => line.length), 10);
      const calculatedWidth = Math.max(minWidth, Math.min(maxLineLength * 8 + padding, 600));
      
      // Calculate height based on number of lines
      const lineCount = Math.max(lines.length, 2);
      const calculatedHeight = Math.max(minHeight, Math.min(lineCount * 24 + padding, 400));
      
      setDimensions({
        width: calculatedWidth,
        height: calculatedHeight
      });
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      adjustSize(textareaRef.current);
    }
  }, [currText]);

  return (
    <div 
      style={{
        width: dimensions.width,
        height: dimensions.height,
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        border: 'none',
        borderRadius: '8px',
        padding: '15px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        transition: 'all 0.3s ease'
      }}
    >
      {/* Dynamic input handles for variables */}
      {variables.map((varName, index) => (
        <Handle
          key={`var-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{
            top: `${((index + 1) * 100) / (variables.length + 1)}%`,
            background: '#ff6b6b',
            width: '10px',
            height: '10px'
          }}
          title={varName}
        />
      ))}

      <div style={{
        fontWeight: 'bold',
        marginBottom: '10px',
        fontSize: '14px',
        color: '#333',
        borderBottom: '1px solid rgba(0,0,0,0.1)',
        paddingBottom: '8px'
      }}>
        📝 Text
      </div>
      
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '11px', color: '#666' }}>
          Content:
        </label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          style={{
            width: '100%',
            height: dimensions.height - 80,
            padding: '8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '12px',
            resize: 'none',
            fontFamily: 'monospace',
            background: 'rgba(255,255,255,0.9)'
          }}
          placeholder="Enter text with {{variables}}"
        />
        {variables.length > 0 && (
          <div style={{ fontSize: '10px', color: '#666', marginTop: '4px' }}>
            Variables: {variables.join(', ')}
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ background: '#4ecdc4' }}
        title="Output"
      />
    </div>
  );
}
