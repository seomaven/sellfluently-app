import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function WorkflowList() {
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load workflows when the page opens
  useEffect(() => {
    loadWorkflows();
  }, []);

  const loadWorkflows = async () => {
    try {
      const data = await api.getWorkflows();
      setWorkflows(data);
    } catch (error) {
      alert("Error loading workflows");
    } finally {
      setLoading(false);
    }
  };

  // Run a workflow when the button is clicked
  const handleRun = async (workflowId) => {
    // Simple popup to ask for input
    const input = window.prompt("Enter input for the AI (e.g. 'Meeting notes...'):", "Test data for AI");
    if (!input) return;

    try {
      const result = await api.startExecution(workflowId, input);
      alert(`🚀 Workflow Started! Execution ID: ${result.executionId}\n(We will build the tracking screen next!)`);
    } catch (error) {
      alert("Error starting workflow: " + error.message);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>📂 Your Workflows</h1>
      
      {workflows.length === 0 && <p>No workflows found. Go create one!</p>}

      {workflows.map(wf => (
        <div key={wf._id} style={{ 
          border: '1px solid #ddd', 
          padding: '15px', 
          marginBottom: '10px', 
          borderRadius: '8px',
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div>
            <h3 style={{ margin: '0 0 5px 0' }}>{wf.name}</h3>
            <span style={{ background: '#eee', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
              {wf.steps.length} Steps
            </span>
          </div>
          <button 
            onClick={() => handleRun(wf._id)} 
            style={{ 
              background: '#007bff', 
              color: 'white', 
              border: 'none',
              padding: '10px 20px', 
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Run ▶
          </button>
        </div>
      ))}
    </div>
  );
}