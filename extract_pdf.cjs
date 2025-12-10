const fs = require('fs');
const pdf = require('pdf-parse');

const dataBuffer = fs.readFileSync('Pinara Digital Compro 2025.pdf');

pdf(dataBuffer).then(function (data) {
    console.log(data.text);
}).catch(err => {
    console.error("Error extraction:", err);
});
