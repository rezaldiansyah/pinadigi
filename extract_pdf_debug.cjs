const fs = require('fs');
const pdfLib = require('pdf-parse');

console.log('Type of export:', typeof pdfLib);
console.log('Export keys:', Object.keys(pdfLib));

if (typeof pdfLib === 'function') {
    const dataBuffer = fs.readFileSync('Pinara Digital Compro 2025.pdf');
    pdfLib(dataBuffer).then(function (data) {
        console.log(data.text);
    }).catch(console.error);
} else if (typeof pdfLib.default === 'function') {
    const dataBuffer = fs.readFileSync('Pinara Digital Compro 2025.pdf');
    pdfLib.default(dataBuffer).then(function (data) {
        console.log(data.text);
    }).catch(console.error);
}
