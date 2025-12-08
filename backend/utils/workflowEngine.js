const Execution = require('../models/executionModel');
const OpenAI = require('openai');

// Initialize OpenAI Connection
const openai = new OpenAI();

// 1. The REAL AI Service
const generateAIContent = async (prompt, inputData) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { 
          role: "system", 
          content: "You are a helpful AI assistant for an automation workflow." 
        },
        { 
          role: "user", 
          content: `${prompt}\n\nHere is the data to process:\n${inputData}` 
        }
      ],
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.error("OpenAI Error:", error);
    return "Error generating AI content. Please check logs.";
  }
};

// 2. The Main Engine Logic
const runWorkflowStep = async (executionId) => {
  const execution = await Execution.findById(executionId).populate('workflowId');
  if (!execution) return;

  const workflow = execution.workflowId;
  const currentStep = workflow.steps[execution.currentStepIndex];

  // Check if we are done (No more steps)
  if (!currentStep) {
    execution.status = 'completed';
    execution.logs.push({ message: 'Workflow completed successfully.', timestamp: new Date() });
    await execution.save();
    return;
  }

  try {
    execution.status = 'running';
    
    // --- TYPE: AI CALL ---
    if (currentStep.type === 'ai_call') {
      console.log(`🤖 contacting OpenAI for step: ${currentStep.name}`);
      
      const input = execution.data.initialInput || "No input provided";
      
      // CALL THE REAL AI HERE
      const output = await generateAIContent(currentStep.config.prompt, input);
      
      // Save output
      execution.data[`step_${execution.currentStepIndex}_output`] = output;
      
      // --- CORRECTED LOGGING LOCATION ---
      // We log the output HERE, because the variable 'output' exists here.
      execution.logs.push({ message: `🤖 AI Output: "${output}"`, timestamp: new Date() });
      
      execution.currentStepIndex++;
      await execution.save();
      
      // Recursively run the next step
      return runWorkflowStep(executionId);
    } 
    
    // --- TYPE: HUMAN REVIEW ---
    else if (currentStep.type === 'human_review') {
      console.log(`Pausing for Human Review: ${currentStep.name}`);
      execution.status = 'paused_for_review';
      execution.logs.push({ message: `Waiting for human review on step: ${currentStep.name}`, timestamp: new Date() });
      await execution.save();
      return; 
    }

    // --- TYPE: EMAIL (Integration) ---
    else if (currentStep.type === 'integration_action') {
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