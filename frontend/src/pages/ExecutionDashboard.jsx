import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function ExecutionDashboard() {
  const [executions, setExecutions] = useState([]);

  // Load data every 2 seconds (so you see updates live!)
  useEffect(() => {
    fetchExecutions();
    const interval = setInterval(fetchExecutions, 2000);
    return () => clearInterval(interval);
  }, []);

  const fetchExecutions = async () => {
    try {
      const data = await api.getAllExecutions();
      setExecutions(data);
    } catch (error) {
      console.error("Error loading dashboard");
    }
  };

  const handleApprove = async (id) => {
    await api.approveExecution(id);
    alert("✅ Approved! Workflow resuming...");
    fetchExecutions(); // Refresh immediately
  };

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>📊 Mission Control</h1>
      
      {executions.length === 0 && <p>No active missions.</p>}

      {executions.map(ex => (
        <div key={ex._id} style={{ 
          border: '1px solid #ccc', 
          marginBottom: '15px', 
          padding: '15px', 
          borderRadius: '8px',
          backgroundColor: ex.status === 'paused_for_review' ? '#fff3cd' : 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <h3>{ex.workflowId?.name || 'Unknown Workflow'}</h3>
            <span style={{ 
              fontWeight: 'bold', 
              color: ex.status === 'completed' ? 'green' : ex.status === 'paused_for_review' ? 'orange' : 'blue' 
            }}>
              {ex.status.toUpperCase().replace(/_/g, ' ')}
            </span>
          </div>

          <p><strong>Step:</strong> {ex.currentStepIndex + 1}</p>
          
          {/* LOGS SECTION */}
          <div style={{ background: '#f5f5f5', padding: '10px', fontSize: '0.9em', maxHeight: '100px', overflowY: 'auto' }}>
            {ex.logs.map((log, i) => (
              <div key={i}>🕒 {new Date(log.timestamp).toLocaleTimeString()}: {log.message}</div>
            ))}
          </div>

          {/* APPROVE BUTTON (Only shows if paused) */}
          {ex.status === 'paused_for_review' && (
            <button 
              onClick={() => handleApprove(ex._id)}
              style={{ 
                marginTop: '10px', 
                background: '#ffc107', 
                color: 'black', 
                border: 'none', 
                padding: '10px 20px', 
                cursor: 'pointer', 
                fontWeight: 'bold' 
              }}
            >
              ✋ Review & Approve
            </button>
          )}
        </div>
      ))}
    </div>
  );
}