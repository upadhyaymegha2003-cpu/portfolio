import { execSync } from 'child_process';
try {
  const output = execSync('git log -p src/components/Projects.tsx').toString();
  console.log(output);
} catch (e) {
  console.error(e);
}
