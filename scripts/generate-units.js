// generate-units.js

const fs = require('fs');
const path = require('path');

// Example raw data
const rawData = [
    { unit: 'Unit 1', content: 'Content for Unit 1' },
    { unit: 'Unit 2', content: 'Content for Unit 2' }
];

// Function to generate unit files
const generateUnitFiles = (data) => {
    data.forEach(({ unit, content }) => {
        const filePath = path.join(__dirname, `${unit.toLowerCase().replace(/\s+/g, '-')}.js`);
        fs.writeFileSync(filePath, `// ${unit}\n${content}`);
    });
};

generateUnitFiles(rawData);
console.log('Unit files generated successfully.');