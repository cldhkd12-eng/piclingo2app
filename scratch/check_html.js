const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// extract the script block
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  const scriptContent = scriptMatch[1];
  const tempFile = path.join(__dirname, 'temp_check.js');
  fs.writeFileSync(tempFile, scriptContent);
  console.log('Script extracted. Running syntax check...');
  try {
    require('child_process').execSync('node -c "' + tempFile + '"', { stdio: 'inherit' });
    console.log('Syntax check passed!');
  } catch (e) {
    console.error('Syntax check failed!');
  } finally {
    fs.unlinkSync(tempFile);
  }
} else {
  console.log('No <script> tag found.');
}
