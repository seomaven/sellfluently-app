import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import WorkflowBuilder from './pages/WorkflowBuilder';
import WorkflowList from './pages/WorkflowList';
import ExecutionDashboard from './pages/ExecutionDashboard';

function App() {
  return (
    <BrowserRouter>
      {/* Navigation Bar */}
      <nav style={{ padding: '15px 30px', background: '#222', color: 'white', display: 'flex', gap: '20px' }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.2em', marginRight: 'auto' }}>SellFluently MVP</div>
        
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>📂 Workflows</Link>
        <Link to="/dashboard" style={{ color: '#ffc107', textDecoration: 'none' }}>📊 Dashboard</Link>
        <Link to="/create" style={{ color: '#4caf50', fontWeight: 'bold', textDecoration: 'none' }}>+ Create New</Link>
      </nav>
      
      {/* Page Content */}
      <Routes>
        <Route path="/" element={<WorkflowList />} />
        <Route path="/create" element={<WorkflowBuilder />} />
        <Route path="/dashboard" element={<ExecutionDashboard />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;