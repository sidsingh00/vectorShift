// BaseNode.js - Reusable abstraction for all node types

import { Handle, Position } from 'reactflow';

export const BaseNode = ({ 
  id, 
  data, 
  config 
}) => {
  const {
    title,
    content,
    handles,
    style = {},
    className = ''
  } = config;

  const defaultStyle = {
    background: '#ffffff',
    border: '2px solid #1a192b',
    borderRadius: '8px',
    padding: '15px',
    minWidth: '200px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    ...style
  };

  return (
    <div style={defaultStyle} className={className}>
      {/* Render input handles */}
      {handles?.inputs?.map((handle, index) => (
        <Handle
          key={`input-${handle.id || index}`}
          type="target"
          position={Position.Left}
          id={`${id}-${handle.id}`}
          style={{
            top: handle.top || `${((index + 1) * 100) / (handles.inputs.length + 1)}%`,
            background: '#555',
            ...handle.style
          }}
          title={handle.label}
        />
      ))}

      {/* Title */}
      {title && (
        <div style={{
          fontWeight: 'bold',
          marginBottom: '10px',
          fontSize: '14px',
          color: '#1a192b',
          borderBottom: '1px solid #e0e0e0',
          paddingBottom: '8px'
        }}>
          {typeof title === 'function' ? title() : title}
        </div>
      )}

      {/* Content */}
      <div style={{ fontSize: '12px' }}>
        {typeof content === 'function' ? content() : content}
      </div>

      {/* Render output handles */}
      {handles?.outputs?.map((handle, index) => (
        <Handle
          key={`output-${handle.id || index}`}
          type="source"
          position={Position.Right}
          id={`${id}-${handle.id}`}
          style={{
            top: handle.top || `${((index + 1) * 100) / (handles.outputs.length + 1)}%`,
            background: '#555',
            ...handle.style
          }}
          title={handle.label}
        />
      ))}
    </div>
  );
};
