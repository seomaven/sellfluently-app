const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const executionSchema = new Schema({
  workflowId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workflow', required: true },
  status: { 
    type: String, 
    enum: ['pending', 'running', 'paused_for_review', 'completed', 'failed'], 
    default: 'pending' 
  },
  currentStepIndex: { type: Number, default: 0 },
  data: { type: Object, default: {} }, // Stores the input and output of every step
  logs: [{ message: String, timestamp: Date }]
}, { timestamps: true });

module.exports = mongoose.model('Execution', executionSchema);