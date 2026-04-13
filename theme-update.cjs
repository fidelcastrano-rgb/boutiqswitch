const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
  });
}

const replacements = [
  // Backgrounds
  { from: /bg-white/g, to: 'bg-card' },
  { from: /bg-gray-50/g, to: 'bg-primary' },
  { from: /bg-gray-100/g, to: 'bg-card-hover' },
  { from: /bg-gray-200/g, to: 'bg-[#222]' },
  { from: /bg-gray-900/g, to: 'bg-primary-dark' },
  { from: /bg-deep-blue/g, to: 'bg-primary-dark' },
  { from: /bg-bright-orange/g, to: 'bg-accent' },
  { from: /hover:bg-orange-600/g, to: 'hover:bg-accent-hover' },
  { from: /hover:bg-gray-100/g, to: 'hover:bg-card-hover' },
  { from: /hover:bg-gray-50/g, to: 'hover:bg-card' },

  // Text colors
  { from: /text-gray-900/g, to: 'text-white' },
  { from: /text-gray-800/g, to: 'text-white\/90' },
  { from: /text-gray-700/g, to: 'text-support' },
  { from: /text-gray-600/g, to: 'text-support' },
  { from: /text-gray-500/g, to: 'text-support' },
  { from: /text-gray-400/g, to: 'text-support\/80' },
  { from: /text-gray-300/g, to: 'text-support\/60' },
  { from: /text-deep-blue/g, to: 'text-white' },
  { from: /text-bright-orange/g, to: 'text-accent' },
  { from: /text-dark-gray/g, to: 'text-white' },
  { from: /hover:text-bright-orange/g, to: 'hover:text-accent' },
  { from: /hover:text-deep-blue/g, to: 'hover:text-white' },

  // Borders
  { from: /border-gray-100/g, to: 'border-card-hover' },
  { from: /border-gray-200/g, to: 'border-[#333]' },
  { from: /border-gray-300/g, to: 'border-[#444]' },
  { from: /border-deep-blue/g, to: 'border-primary-dark' },
  { from: /border-bright-orange/g, to: 'border-accent' },
  { from: /hover:border-deep-blue/g, to: 'hover:border-white' },
  
  // Specific overlays / effects
  { from: /bg-white\/80/g, to: 'bg-primary\/80' },
  { from: /bg-white\/90/g, to: 'bg-primary\/90' },
  { from: /bg-white\/10/g, to: 'bg-white\/10' }, // keep glass
  { from: /bg-deep-blue\/10/g, to: 'bg-white\/5' },
  { from: /bg-bright-orange\/10/g, to: 'bg-accent\/10' },
  { from: /bg-orange-50/g, to: 'bg-accent\/5' },
  { from: /bg-orange-100/g, to: 'bg-accent\/10' },
  { from: /bg-blue-50/g, to: 'bg-white\/5' },
];

walk('./src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    replacements.forEach(r => {
      content = content.replace(r.from, r.to);
    });
    
    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('Updated', filePath);
    }
  }
});
