// submit.js

import { useStore } from './store';

export const SubmitButton = () => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);

    const handleSubmit = async () => {
        // Prepare the pipeline data
        const pipelineData = {
            nodes: nodes.map(node => ({
                id: node.id,
                type: node.type,
                position: node.position
            })),
            edges: edges.map(edge => ({
                id: edge.id,
                source: edge.source,
                target: edge.target
            }))
        };

        try {
            // Send to backend
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(pipelineData),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            // Show alert with results
            const dagStatus = result.is_dag ? '✅ Yes' : '❌ No';
            const message = `
Pipeline Analysis Results:

📊 Number of Nodes: ${result.num_nodes}
🔗 Number of Edges: ${result.num_edges}
🔄 Is DAG (Directed Acyclic Graph): ${dagStatus}

${result.is_dag ? 
    '✨ Great! Your pipeline is a valid DAG.' : 
    '⚠️ Warning: Your pipeline contains cycles. This may cause infinite loops.'}
            `;
            
            alert(message.trim());
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            alert(`❌ Error: Failed to analyze pipeline.\n\nDetails: ${error.message}\n\nMake sure the backend server is running on http://localhost:8000`);
        }
    };

    return (
        <div style={{
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '20px',
            background: '#f8f9fa'
        }}>
            <button 
                type="button"
                onClick={handleSubmit}
                style={{
                    padding: '12px 32px',
                    fontSize: '16px',
                    fontWeight: '600',
                    color: 'white',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s ease',
                    transform: 'scale(1)'
                }}
                onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.15)';
                }}
                onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                }}
            >
                🚀 Submit Pipeline
            </button>
        </div>
    );
}
