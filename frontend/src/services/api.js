import axios from 'axios';

// Correct Backend URL
const API_URL = 'https://silver-telegram-jj6p6jxww4w3p44r-4001.app.github.dev/api/mvp';

export const api = {
  // Get all saved workflows
  getWorkflows: async () => {
    const response = await axios.get(`${API_URL}/workflows`);
    return response.data;
  },

  // Create a new workflow
  createWorkflow: async (workflowData) => {
    const response = await axios.post(`${API_URL}/workflows`, workflowData);
    return response.data;
  },

  // Start a workflow
  startExecution: async (workflowId, initialInput) => {
    const response = await axios.post(`${API_URL}/executions`, {
      workflowId,
      initialInput
    });
    return response.data;
  },

  // Get status
  getExecution: async (executionId) => {
    const response = await axios.get(`${API_URL}/executions/${executionId}`);
    return response.data;
  },

  // Approve a paused workflow
  approveExecution: async (executionId) => {
    const response = await axios.post(`${API_URL}/executions/${executionId}/approve`);
    return response.data;
  },

  // Get ALL executions (Dashboard)
  getAllExecutions: async () => {
    const response = await axios.get(`${API_URL}/executions`);
    return response.data;
  }
};