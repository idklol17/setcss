const fs = require("fs");

// Design tokens (your theme)
const config = {
  colors: {
    primary: "#3490dc",
    danger: "#e3342f",
    success: "#38c172",
  },
  spacing: {
    1: "0.25rem",
    2: "0.5rem",
    4: "1rem",
    8: "2rem",
  },
};

// Start CSS output
let css = "";

// Generate padding utilities
for (const [key, value] of Object.entries(config.spacing)) {
  css += `.p-${key} { padding: ${value}; }\n`;
  css += `.m-${key} { margin: ${value}; }\n`;
}

// Generate text color utilities
for (const [name, value] of Object.entries(config.colors)) {
  css += `.text-${name} { color: ${value}; }\n`;
  css += `.bg-${name} { background-color: ${value}; }\n`;
}

// Save file
fs.writeFileSync("./dist/SetCSS.css", css);
console.log("✅ SetCSS generated!");
