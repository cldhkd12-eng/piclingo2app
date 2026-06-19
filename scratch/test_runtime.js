const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'piclingo (3).html');
const html = fs.readFileSync(htmlPath, 'utf8');

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (!scriptMatch) {
  console.log('No script tag found');
  process.exit(1);
}

const jsCode = scriptMatch[1];

// Mock the DOM and browser globals
const mockDOM = {
  getElementById: (id) => {
    console.log('document.getElementById called for:', id);
    return {
      classList: {
        add: () => {},
        remove: () => {},
        toggle: () => {},
      },
      style: {},
      textContent: '',
      innerHTML: '',
      addEventListener: () => {},
    };
  },
  querySelectorAll: (selector) => {
    console.log('document.querySelectorAll called for:', selector);
    return [];
  },
};

global.document = mockDOM;
global.window = {
  addEventListener: () => {},
};
global.navigator = {
  geolocation: {},
};
global.speechSynthesis = {
  cancel: () => {},
  speak: () => {},
};
global.fetch = () => {
  return Promise.resolve({
    json: () => Promise.resolve({}),
  });
};
global.setInterval = () => {};
global.setTimeout = (fn) => fn();

try {
  console.log('Running script initialization...');
  eval(jsCode);
  console.log('Initialization completed successfully without runtime errors!');
} catch (e) {
  console.error('Runtime error during initialization:', e);
}
