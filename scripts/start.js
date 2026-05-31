const { spawn } = require('child_process');
const path = require('path');

function startAzurite() {
  const azurite = spawn('npx', ['azurite', '--silent', '--location', path.join(process.cwd(), 'azurite_storage')], {
    stdio: 'inherit',
    shell: true
  });

  azurite.on('error', (err) => {
    console.error('Failed to start Azurite:', err);
  });

  return azurite;
}

function startFunc() {
  const func = spawn('func', ['start', '--script-root', 'src/functions', '--javascript'], {
    stdio: 'inherit',
    shell: true
  });

  func.on('error', (err) => {
    console.error('Failed to start func:', err);
  });

  return func;
}

async function main() {
  console.log('Starting Azurite (local storage emulator)...');
  const azurite = startAzurite();

  // Give Azurite a moment to start before launching func
  await new Promise((resolve) => setTimeout(resolve, 1200));

  console.log('Starting Azure Functions host...');
  const func = startFunc();

  function shutdown() {
    console.log('\nShutting down...');
    try { azurite.kill(); } catch (e) {}
    try { func.kill(); } catch (e) {}
    process.exit();
  }

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
