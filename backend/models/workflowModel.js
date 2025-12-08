const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// 1. The Blueprint for a Single Step
const stepSchema = new Schema({
  id: { type: String, required: true }, // e.g., "step_1"
  type: { 
    type: String, 
    enum: ['ai_call', 'human_review', 'integration_action'], 
    required: true 
  },
  name: { type: String, required: true },
  config: { type: Object, default: {} } // Stores prompts, email addresses, etc.
});

// 2. The Blueprint for the Workflow itself
const workflowSchema = new Schema({
  name: { type: String, required: true },
  steps: [stepSchema], // A simple linear list of steps
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Workflow', workflowSchema);