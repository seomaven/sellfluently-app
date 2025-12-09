import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import CreateListingPage from './pages/CreateListingPage'; // <--- New Import
import WorkflowList from './pages/WorkflowList';
import ExecutionDashboard from './pages/ExecutionDashboard';

function App() {
  return (
    <BrowserRouter>
      {/* Navigation Bar */}
      <nav style={{ padding: '15px 30px', background: '#222', color: 'white', display: 'flex', gap: '20px', alignItems: 'center' }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.2em', marginRight: 'auto', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span>📦 SellFluently</span>
          <span style={{ fontSize: '0.6em', background: '#2563eb', padding: '2px 6px', borderRadius: '4px' }}>AMAZON EDITION</span>
        </div>
        
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>📂 History</Link>
        <Link to="/dashboard" style={{ color: '#ffc107', textDecoration: 'none' }}>📊 Dashboard</Link>
        
        {/* The New "Hero" Button */}
        <Link to="/create-listing" style={{ 
          color: 'white', 
          background: '#10b981', 
          padding: '8px 16px', 
          borderRadius: '4px',
          fontWeight: 'bold', 
          textDecoration: 'none' 
        }}>
          + New Listing
        </Link>
      </nav>
      
      {/* Page Routing */}
      <Routes>
        <Route path="/" element={<WorkflowList />} />
        {/* We map the new page here */}
        <Route path="/create-listing" element={<CreateListingPage />} />
        <Route path="/dashboard" element={<ExecutionDashboard />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;