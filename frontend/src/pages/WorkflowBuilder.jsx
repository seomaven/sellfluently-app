import { useState } from 'react';
import { api } from '../services/api';

export default function WorkflowBuilder() {
  const [name, setName] = useState('');
  const [steps, setSteps] = useState([]);
  const [message, setMessage] = useState('');

  // Add a new step to the list
  const addStep = (type) => {
    const newStep = {
      id: `step_${steps.length + 1}`,
      type: type,
      name: type === 'ai_call' ? 'AI Generator' : type === 'human_review' ? 'Human Check' : 'Email Sender',
      config: type === 'ai_call' ? { prompt: '' } : type === 'integration_action' ? { recipient: '' } : {}
    };
    setSteps([...steps, newStep]);
  };

  // Handle saving to the backend
  const handleSave = async () => {
    if (!name) return setMessage('Please name your workflow');
    try {
      setMessage('Saving...');
      await api.createWorkflow({ name, steps });
      setMessage('Workflow Saved Successfully! ✅');
      setSteps([]);
      setName('');
    } catch (error) {
      setMessage('Error saving: ' + error.message);
    }
  };

  // Helper to update config of a specific step
  const updateStepConfig = (index, key, value) => {
    const updatedSteps = [...steps];
    updatedSteps[index].config[key] = value;
    setSteps(updatedSteps);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>🛠 Create New Workflow</h1>

      <div style={{ marginBottom: '20px' }}>
        <label><strong>Workflow Name:</strong></label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Weekly Report Generator"
          style={{ width: '100%', padding: '8px', marginTop: '5px' }}
        />
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => addStep('ai_call')}>+ Add AI Step</button>
        <button onClick={() => addStep('human_review')}>+ Add Human Review</button>
        <button onClick={() => addStep('integration_action')}>+ Add Email Step</button>
      </div>

      <div style={{ border: '1px solid #ccc', padding: '10px', minHeight: '100px', marginBottom: '20px' }}>
        {steps.length === 0 && <p style={{ color: '#888' }}>No steps added yet. Click buttons above.</p>}
        
        {steps.map((step, index) => (
          <div key={index} style={{ background: '#f9f9f9', padding: '10px', marginBottom: '10px', borderLeft: '4px solid blue' }}>
            <strong>{index + 1}. {step.name}</strong>
            
            {/* Input for AI Prompt */}
            {step.type === 'ai_call' && (
              <input 
                placeholder="Enter AI Prompt..." 
                value={step.config.prompt}
                onChange={(e) => updateStepConfig(index, 'prompt', e.target.value)}
                style={{ display: 'block', width: '90%', marginTop: '5px' }}
              />
            )}

            {/* Input for Email Recipient */}
            {step.type === 'integration_action' && (
              <input 
                placeholder="Recipient Email" 
                value={step.config.recipient}
                onChange={(e) => updateStepConfig(index, 'recipient', e.target.value)}
                style={{ display: 'block', width: '90%', marginTop: '5px' }}
              />
            )}
          </div>
        ))}
      </div>

      <button onClick={handleSave} style={{ background: 'green', color: 'white', padding: '10px 20px', fontSize: '16px' }}>
        Save Workflow
      </button>
      
      {message && <p style={{ marginTop: '10px', fontWeight: 'bold' }}>{message}</p>}
    </div>
  );
}