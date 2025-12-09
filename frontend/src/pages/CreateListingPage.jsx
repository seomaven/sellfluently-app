import { useState } from 'react';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function CreateListingPage() {
  const [productName, setProductName] = useState('');
  const [market, setMarket] = useState('Amazon US');
  const [rawSpecs, setRawSpecs] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleOneClickCreate = async () => {
    if (!productName || !rawSpecs) return alert("Please fill in all fields");
    setLoading(true);

    try {
      const workflowPayload = {
        name: `Listing: ${productName} (${market})`,
        steps: [
          {
            id: 'step_1',
            type: 'ai_call',
            name: 'Generate SEO Listing',
            config: { prompt: 'USED_INTERNAL_TEMPLATE' } 
          },
          {
            id: 'step_2',
            type: 'human_review',
            name: 'Verify Native English Tone',
            config: {}
          },
          {
            id: 'step_3',
            type: 'integration_action',
            name: 'Email Result',
            config: { recipient: 'seller@example.com' }
          }
        ]
      };

      const workflow = await api.createWorkflow(workflowPayload);
      await api.startExecution(workflow._id, rawSpecs);

      alert("🚀 Engine Started! Redirecting to Dashboard...");
      navigate('/dashboard');

    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>📦 New Amazon Listing</h1>
      <p style={{ color: '#666' }}>Paste your raw factory specs below. AI will generate Title, Bullets, and SEO.</p>

      <div style={{ display: 'grid', gap: '15px', marginTop: '20px' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Product Name</label>
          <input 
            value={productName} 
            onChange={(e) => setProductName(e.target.value)} 
            placeholder="e.g. Bamboo Cutting Board"
            style={{ width: '100%', padding: '10px', fontSize: '16px' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Target Marketplace</label>
          <select 
            value={market} 
            onChange={(e) => setMarket(e.target.value)}
            style={{ width: '100%', padding: '10px', fontSize: '16px' }}
          >
            <option>Amazon US</option>
            <option>Amazon UK</option>
            <option>Shopify Global</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Raw Specs (Messy text is okay)</label>
          <textarea 
            value={rawSpecs} 
            onChange={(e) => setRawSpecs(e.target.value)} 
            rows={8}
            placeholder="Paste factory notes, dimensions, materials here..."
            style={{ width: '100%', padding: '10px', fontSize: '14px' }}
          />
        </div>

        <button 
          onClick={handleOneClickCreate}
          disabled={loading}
          style={{ 
            background: loading ? '#ccc' : '#2563eb', 
            color: 'white', 
            padding: '15px', 
            fontSize: '18px', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '10px'
          }}
        >
          {loading ? 'Thinking...' : '✨ Generate Listing'}
        </button>
      </div>
    </div>
  );
}