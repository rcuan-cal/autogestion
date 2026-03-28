// watcher.js - FULLY AUTONOMOUS DAG ORCHESTRATOR
const chokidar = require('chokidar');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const specsDir = path.join(__dirname, '../../.agent/specs');
const stabilityThreshold = 2000;

const processingFiles = new Set();

console.log(`[MASTER ORCHESTRATOR] Monitoring Specs Directory: ${specsDir}`);

const watcher = chokidar.watch(specsDir, {
  persistent: true,
  ignoreInitial: false,
  depth: 5, // Aumentado a 5 para ver dentro de tasks/todo/archivo.md
  awaitWriteFinish: {
    stabilityThreshold: stabilityThreshold,
    pollInterval: 150
  }
});

watcher.on('add', (filePath) => handleEvent('add', filePath));
watcher.on('change', (filePath) => handleEvent('change', filePath));

async function handleEvent(type, filePath) {
  if (processingFiles.has(filePath)) return;

  const relativePath = path.relative(specsDir, filePath);
  const parts = relativePath.split(path.sep);

  // 1. AUTO-SCAFFOLDING
  if (parts.length === 1 && filePath.endsWith('.md')) {
    if (!fs.existsSync(filePath)) return;
    if (path.basename(filePath).startsWith('.')) return;

    processingFiles.add(filePath);
    console.log(`[SCAFFOLD] Processing new requirement: ${relativePath}`);
    scaffoldSpec(filePath);
    
    setTimeout(() => processingFiles.delete(filePath), 5000);
    return;
  }

  // 2. DAG EXECUTION
  if (relativePath.includes('tasks')) {
    // Check if an in_progress task was marked as completed by the agent
    if (relativePath.includes('in_progress') && filePath.endsWith('.md')) {
      const specName = parts[0];
      const specPath = path.join(specsDir, specName);
      checkAndMoveCompletedTask(filePath, specPath);
    }
    processDAG();
  }
}

function checkAndMoveCompletedTask(filePath, specPath) {
  try {
    if (!fs.existsSync(filePath)) return;
    const content = fs.readFileSync(filePath, 'utf8');
    const yamlMatch = content.match(/---\n([\s\S]*?)\n---/);
    
    if (yamlMatch && yamlMatch[1].includes('status: [COMPLETED]')) {
      const fileName = path.basename(filePath);
      const destPath = path.join(specPath, 'tasks/completed', fileName);
      console.log(`[STATE MACHINE] Task ${fileName} marked as COMPLETED. Moving to completed/ directory.`);
      fs.renameSync(filePath, destPath);
    }
  } catch (err) {
    console.error(`[ERROR] Failed to check/move completed task:`, err.message);
  }
}

function scaffoldSpec(filePath) {
  const fileName = path.basename(filePath, '.md');
  const specPath = path.join(specsDir, fileName);

  try {
    if (!fs.existsSync(specPath)) {
      fs.mkdirSync(path.join(specPath, 'tasks/todo'), { recursive: true });
      fs.mkdirSync(path.join(specPath, 'tasks/in_progress'), { recursive: true });
      fs.mkdirSync(path.join(specPath, 'tasks/completed'), { recursive: true });
      fs.mkdirSync(path.join(specPath, 'tasks/failed'), { recursive: true });
    }

    const requirementsPath = path.join(specPath, 'requirements.md');
    const originalArchiveName = path.join(specPath, `USER_INPUT_${path.basename(filePath)}`);

    if (fs.existsSync(filePath)) {
      fs.copyFileSync(filePath, requirementsPath);
      fs.renameSync(filePath, originalArchiveName);
      
      console.log(`[SCAFFOLD] Directories created. Original input archived.`);

      fs.writeFileSync(path.join(specPath, 'design.md'), '# Design and Architecture\n\n(Waiting for Lead Developer/Planner)');
      fs.writeFileSync(path.join(specPath, 'plan.md'), '# Execution Plan (PERT)\n\n## Dependencies\n(Waiting for Feature Planner)');

      console.log(`[SCAFFOLD] Triggering Feature Planner...`);
      triggerAgent('Feature Planner', requirementsPath, specPath);
    }
  } catch (err) {
    console.error(`[ERROR] Scaffolding failed for ${fileName}:`, err.message);
  }
}

function processDAG() {
  const specs = fs.readdirSync(specsDir).filter(f => {
    const p = path.join(specsDir, f);
    return !f.startsWith('.') && fs.existsSync(p) && fs.statSync(p).isDirectory();
  });

  for (const spec of specs) {
    const specPath = path.join(specsDir, spec);
    const planPath = path.join(specPath, 'plan.md');
    const tasksDir = path.join(specPath, 'tasks');

    if (!fs.existsSync(planPath) || !fs.existsSync(tasksDir)) continue;

    const todoDir = path.join(tasksDir, 'todo');
    const inProgressDir = path.join(tasksDir, 'in_progress');
    const completedDir = path.join(tasksDir, 'completed');

    if (!fs.existsSync(todoDir) || !fs.existsSync(completedDir)) continue;

    const todoFiles = fs.readdirSync(todoDir).filter(f => f.endsWith('.md'));
    const completedFiles = fs.readdirSync(completedDir).filter(f => f.endsWith('.md'));
    const inProgressFiles = fs.readdirSync(inProgressDir).filter(f => f.endsWith('.md'));

    const planContent = fs.readFileSync(planPath, 'utf8');
    
    todoFiles.forEach(taskFile => {
      const depMatch = planContent.match(new RegExp(`-\\s*${taskFile}:\\s*\\[(.*?)\\]`));
      
      let readyToDispatch = false;
      if (depMatch) {
        const deps = depMatch[1].split(',').map(d => d.trim()).filter(d => d !== '');
        readyToDispatch = deps.every(d => completedFiles.includes(d));
      } else {
        readyToDispatch = true;
      }

      if (readyToDispatch && !inProgressFiles.includes(taskFile)) {
        dispatchTask(spec, taskFile);
      }
    });
  }
}

function dispatchTask(spec, taskFile) {
  const specPath = path.join(specsDir, spec);
  const oldPath = path.join(specPath, 'tasks/todo', taskFile);
  const newPath = path.join(specPath, 'tasks/in_progress', taskFile);

  if (fs.existsSync(oldPath)) {
    console.log(`[DAG] Task READY: ${taskFile} in spec ${spec}. Moving to in_progress.`);
    fs.renameSync(oldPath, newPath);
    triggerAgent('Lead Developer', newPath, specPath);
  }
}

function triggerAgent(role, filePath, specContext) {
  const personaMap = {
    'Feature Planner': '.agent/agents/feature-planner.md',
    'Lead Developer': '.agent/agents/lead-developer.md'
  };

  const personaFile = personaMap[role];
  
  // Construct the prompt. We tell Gemini to read the specific persona file and act on the spec.
  const prompt = `Read your role definition from ${personaFile}. Your current focus is the specification at ${specContext}. Read the requirements there. Your current task file is ${filePath}. Perform your duties as defined in your persona (e.g., if Planner, update plan.md and create files in tasks/todo/. If Developer, write code and move the task to completed/).`;

  console.log(`\n[EXEC] >>> CALLING ${role.toUpperCase()} <<<`);
  console.log(`Executing: gemini "${prompt}"`);
  
  // Actually execute the CLI agent
  exec(`gemini "${prompt}"`, (error, stdout, stderr) => {
    if (error) {
      console.error(`[EXEC ERROR] ${role} failed:`, error.message);
      return;
    }
    if (stderr) {
      console.warn(`[EXEC WARN] ${role}:`, stderr);
    }
    console.log(`[EXEC SUCCESS] ${role} completed their turn.`);
    console.log(stdout);
  });
}
