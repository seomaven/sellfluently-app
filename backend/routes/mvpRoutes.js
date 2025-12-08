const express = require('express');
const router = express.Router();
const Workflow = require('../models/workflowModel');
const Execution = require('../models/executionModel');
const { runWorkflowStep } = require('../utils/workflowEngine');

// 1. Create a new Workflow Definition
router.post('/workflows', async (req, res) => {
  try {
    const workflow = await Workflow.create(req.body);
    res.status(201).json(workflow);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// 2. Get All Workflows
router.get('/workflows', async (req, res) => {
  const workflows = await Workflow.find();
  res.json(workflows);
});

// 3. Start a Workflow (Create Execution)
router.post('/executions', async (req, res) => {
  const { workflowId, initialInput } = req.body;
  try {
    const execution = await Execution.create({ 
      workflowId, 
      data: { initialInput } 
    });
    
    // Trigger the engine!
    runWorkflowStep(execution._id);
    
    res.status(201).json({ message: "Workflow started", executionId: execution._id });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// 4. Get Execution Status
router.get('/executions/:id', async (req, res) => {
  const execution = await Execution.findById(req.params.id).populate('workflowId');
  res.json(execution);
});

// 5. Human Approval (Resume Workflow)
router.post('/executions/:id/approve', async (req, res) => {
  const execution = await Execution.findById(req.params.id);
  
  if (execution.status !== 'paused_for_review') {
    return res.status(400).json({ error: "Workflow is not waiting for review" });
  }

  // Move past the review step
  execution.currentStepIndex++;
  execution.status = 'running';
  await execution.save();

  // Resume the engine
  runWorkflowStep(execution._id);

  res.json({ message: "Review approved. Workflow resuming." });
});
// 6. Get ALL Executions (Dashboard)
router.get('/executions', async (req, res) => {
  try {
    // Get all executions, newest first
    const executions = await Execution.find().sort({ createdAt: -1 }).populate('workflowId');
    res.json(executions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;