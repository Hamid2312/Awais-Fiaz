const { spawnSync } = require('child_process');

const script = process.argv[2];
if (!script) {
  console.error('Usage: node scripts/cra.js <start|build|test>');
  process.exit(1);
}

const existing = process.env.NODE_OPTIONS || '';
const nodeOptions = existing.includes('--openssl-legacy-provider')
  ? existing
  : `${existing} --openssl-legacy-provider`.trim();

const result = spawnSync(
  process.execPath,
  [require.resolve(`react-scripts/scripts/${script}`), ...process.argv.slice(3)],
  {
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_OPTIONS: nodeOptions,
    },
  }
);

if (result.error) {
  console.error(result.error);
  process.exit(1);
}

process.exit(result.status === null ? 1 : result.status);
