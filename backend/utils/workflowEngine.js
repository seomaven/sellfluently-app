const Execution = require('../models/executionModel');

// A Fake AI Service (Simulation)
const simulateAICall = async (prompt, inputData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`[AI Generated] Processed: "${inputData}" based on prompt: "${prompt}"`);
    }, 1000); // Fakes a 1-second delay
  });
};

// The Main Engine Logic
const runWorkflowStep = async (executionId) => {
  const execution = await Execution.findById(executionId).populate('workflowId');
  if (!execution) return;

  const workflow = execution.workflowId;
  const currentStep = workflow.steps[execution.currentStepIndex];

  // 1. Check if we are done (No more steps)
  if (!currentStep) {
    execution.status = 'completed';
    execution.logs.push({ message: 'Workflow completed successfully.', timestamp: new Date() });
    await execution.save();
    console.log("WORKFLOW FINISHED!");
    return;
  }

  // 2. Process the Step based on Type
  try {
    execution.status = 'running';
    
    if (currentStep.type === 'ai_call') {
      console.log(`Running AI Step: ${currentStep.name}`);
      const input = execution.data.initialInput || "No input provided";
      const output = await simulateAICall(currentStep.config.prompt, input);
      
      // Save output and move to next step
      execution.data[`step_${execution.currentStepIndex}_output`] = output;
      execution.currentStepIndex++;
      execution.logs.push({ message: `Step ${currentStep.name} completed via AI.`, timestamp: new Date() });
      await execution.save();
      
      // Recursively run the next step
      return runWorkflowStep(executionId);
    } 
    
    else if (currentStep.type === 'human_review') {
      // STOP! Pause for human.
      console.log(`Pausing for Human Review: ${currentStep.name}`);
      execution.status = 'paused_for_review';
      execution.logs.push({ message: `Waiting for human review on step: ${currentStep.name}`, timestamp: new Date() });
      await execution.save();
      return; // We exit the function here. It waits for you to click "Approve" later.
    }

    else if (currentStep.type === 'integration_action') {
      // Simulate sending an email
      console.log(`SENDING EMAIL TO: ${currentStep.config.recipient}`);
      execution.currentStepIndex++;
      execution.logs.push({ message: `Email sent to ${currentStep.config.recipient}`, timestamp: new Date() });
      await execution.save();
      return runWorkflowStep(executionId);
    }

  } catch (error) {
    execution.status = 'failed';
    execution.logs.push({ message: `Error: ${error.message}`, timestamp: new Date() });
    await execution.save();
  }
};

module.exports = { runWorkflowStep };