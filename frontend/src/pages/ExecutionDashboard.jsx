import { useEffect, useState } from 'react';
import { api } from '../services/api';
import SpeedReviewInterface from '../components/SpeedReviewInterface'; // <--- Import the new editor

export default function ExecutionDashboard() {
  const [executions, setExecutions] = useState([]);

  // Poll for updates every 2 seconds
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
    // In a real app, we would save the edited data here first.
    // For now, we just approve to move to the next step (Emailing).
    await api.approveExecution(id);
    alert("✅ Listing Approved! Sending to integration...");
    fetchExecutions(); 
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>📊 Listing Pipeline</h1>
      
      {executions.length === 0 && <p>No active listings. Go create one!</p>}

      {executions.map(ex => (
        <div key={ex._id} style={{ 
          border: '1px solid #ccc', 
          marginBottom: '20px', 
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
        }}>
          {/* Header */}
          <div style={{ 
            padding: '15px', 
            background: ex.status === 'paused_for_review' ? '#fff3cd' : '#f8f9fa',
            borderBottom: '1px solid #eee',
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h3 style={{ margin: 0 }}>{ex.workflowId?.name || 'Unknown Listing'}</h3>
              <small>Status: <b style={{ color: ex.status === 'completed' ? 'green' : ex.status === 'paused_for_review' ? '#b45309' : 'blue' }}>
                {ex.status.toUpperCase().replace(/_/g, ' ')}
              </b></small>
            </div>
          </div>

          {/* --- THE SPEED REVIEW INTERFACE --- */}
          {/* If paused, show the full editor. If not, just show logs. */}
          {ex.status === 'paused_for_review' ? (
            <div style={{ padding: '0' }}>
              <SpeedReviewInterface execution={ex} onApprove={handleApprove} />
            </div>
          ) : (
            // Standard Log View for running/completed tasks
            <div style={{ padding: '15px', maxHeight: '150px', overflowY: 'auto', background: 'white' }}>
              {ex.logs.map((log, i) => (
                <div key={i} style={{ marginBottom: '5px', fontSize: '14px', fontFamily: 'monospace' }}>
                  <span style={{ color: '#888' }}>{new Date(log.timestamp).toLocaleTimeString()}:</span> {log.message}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}