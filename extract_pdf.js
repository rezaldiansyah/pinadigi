import fs from 'fs';
import pdf from 'pdf-parse';

const dataBuffer = fs.readFileSync('Pinara Digital Compro 2025.pdf');

pdf(dataBuffer).then(function (data) {
    console.log(data.text);
}).catch(err => {
    console.error("Error extraction:", err);
});
