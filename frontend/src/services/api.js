import axios from 'axios';

// AUTOMATIC SELECTION:
// If we are on the live website (Render), use the environment variable.
// If we are working locally (Codespaces), use the internal tunnel ('/api/mvp').
const API_URL = import.meta.env.VITE_API_URL || '/api/mvp';

export const api = {
  getWorkflows: async () => {
    const response = await axios.get(`${API_URL}/workflows`);
    return response.data;
  },
  createWorkflow: async (workflowData) => {
    const response = await axios.post(`${API_URL}/workflows`, workflowData);
    return response.data;
  },
  startExecution: async (workflowId, initialInput) => {
    const response = await axios.post(`${API_URL}/executions`, {
      workflowId,
      initialInput
    });
    return response.data;
  },
  getExecution: async (executionId) => {
    const response = await axios.get(`${API_URL}/executions/${executionId}`);
    return response.data;
  },
  approveExecution: async (executionId) => {
    const response = await axios.post(`${API_URL}/executions/${executionId}/approve`);
    return response.data;
  },
  getAllExecutions: async () => {
    const response = await axios.get(`${API_URL}/executions`);
    return response.data;
  }
};