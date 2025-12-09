import { useState, useEffect } from 'react';

// Expects 'execution' object and 'onApprove' function
export default function SpeedReviewInterface({ execution, onApprove }) {
  // 1. Safely extract data
  const aiData = execution.data?.listing_data || {};
  const rawInput = execution.data?.initialInput || "";

  // 2. Local state for editing
  const [editedTitle, setEditedTitle] = useState(aiData.title || "");
  const [editedBullets, setEditedBullets] = useState(aiData.bullets || []);
  const [editedDescription, setEditedDescription] = useState(aiData.description || "");

  // Update state when data loads
  useEffect(() => {
    if (aiData.title) {
      setEditedTitle(aiData.title);
      setEditedBullets(aiData.bullets || []);
      setEditedDescription(aiData.description);
    }
  }, [aiData]);

  // Handle Bullet point edits
  const handleBulletChange = (index, value) => {
    const newBullets = [...editedBullets];
    newBullets[index] = value;
    setEditedBullets(newBullets);
  };

  return (
    <div style={{ display: 'flex', height: '80vh', border: '1px solid #ccc', margin: '20px 0', background: 'white' }}>
      
      {/* LEFT PANEL: READ ONLY INPUT */}
      <div style={{ flex: 1, padding: '20px', borderRight: '1px solid #ccc', background: '#f9f9f9', overflowY: 'auto' }}>
        <h3 style={{ marginTop: 0 }}>📄 Raw Specs</h3>
        <div style={{ whiteSpace: 'pre-wrap', color: '#555', fontSize: '14px' }}>
          {rawInput}
        </div>
      </div>

      {/* RIGHT PANEL: EDITABLE AI OUTPUT */}
      <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
        <h3 style={{ marginTop: 0, color: '#2563eb' }}>🤖 AI Draft (Editable)</h3>
        
        {/* Title */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Product Title</label>
          <textarea 
            value={editedTitle} 
            onChange={(e) => setEditedTitle(e.target.value)}
            style={{ width: '100%', height: '60px', padding: '8px', borderColor: '#2563eb', borderRadius: '4px' }}
          />
          <small style={{color: editedTitle.length > 200 ? 'red' : 'gray'}}>{editedTitle.length} / 200 chars</small>
        </div>

        {/* Bullets */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Bullet Points</label>
          {editedBullets.map((bullet, i) => (
            <div key={i} style={{ marginBottom: '8px', display: 'flex' }}>
              <span style={{ marginRight: '8px', marginTop: '5px' }}>•</span>
              <textarea 
                value={bullet} 
                onChange={(e) => handleBulletChange(i, e.target.value)}
                style={{ flex: 1, padding: '8px', height: '50px', borderRadius: '4px' }}
              />
            </div>
          ))}
        </div>

        {/* Description */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Description (HTML)</label>
          <textarea 
            value={editedDescription} 
            onChange={(e) => setEditedDescription(e.target.value)}
            style={{ width: '100%', height: '100px', padding: '8px', fontFamily: 'monospace', borderRadius: '4px' }}
          />
        </div>

        <button 
          onClick={() => onApprove(execution._id)}
          style={{ 
            background: '#10b981', color: 'white', padding: '15px 30px', 
            fontSize: '16px', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '100%' 
          }}
        >
          ✅ Approve Listing
        </button>
      </div>
    </div>
  );
}