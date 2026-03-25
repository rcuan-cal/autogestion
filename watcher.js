// watcher.js - Multi-Agent Blackboard Controller
const chokidar = require('chokidar');
const { exec } = require('child_process');
const fs = require('fs');

const blackboardPath = './.agent/spec/tasks.md';
const stabilityThreshold = 2000; // 2 seconds

console.log(`[ORCHESTRATOR] Monitoring Blackboard: ${blackboardPath}`);

const watcher = chokidar.watch(blackboardPath, {
  persistent: true,
  ignoreInitial: true,
  awaitWriteFinish: {
    stabilityThreshold: stabilityThreshold,
    pollInterval: 150
  }
});

watcher.on('change', (path) => {
  console.log(`\n[EVENT] Blackboard update detected: ${path}`);
  
  // Read tasks to determine the next action
  const content = fs.readFileSync(path, 'utf8');
  
  // Logic to identify the next [TODO] task and its assignee
  const lines = content.split('\n');
  const taskLine = lines.find(line => line.includes('[TODO]'));

  if (taskLine) {
    const parts = taskLine.split('|').map(p => p.trim());
    if (parts.length >= 4) {
      const id = parts[1];
      const taskDescription = parts[2];
      const assignee = parts[4];
      
      console.log(`[ORCHESTRATOR] Assigning task ${id} to ${assignee}...`);
      
      // Map assignee to persona file
      const personaMap = {
        'System Orchestrator': '.agent/agents/system-orchestrator.md',
        'Feature Planner': '.agent/agents/feature-planner.md',
        'Lead Developer': '.agent/agents/lead-developer.md'
      };

      const personaPath = personaMap[assignee];

      if (personaPath) {
        // Construct Gemini CLI command
        // Note: Using --profile or equivalent to inject persona context
        const prompt = `You are an agent with the role defined in ${personaPath}. 
Read the current state in ${blackboardPath}. 
Execute the task: "${taskDescription}". 
Update the task status to [IN_PROGRESS] before starting and [COMPLETED] or [FAILED] when done.
Refer to GEMINI.md for global rules.`;

        console.log(`[EXEC] Running Gemini CLI for ${assignee}...`);
        
        // This is a placeholder for the actual CLI call. 
        // In a real autonomous loop, this would trigger the agent.
        // For now, we log the command.
        console.log(`Command: gemini-cli "${prompt}"`);
        
        // To prevent infinite loops or unwanted executions, 
        // we'll stop here unless the user wants to enable full autonomy.
      }
    }
  } else {
    console.log('[ORCHESTRATOR] No active [TODO] tasks found.');
  }
});
