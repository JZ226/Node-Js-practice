// built in module path
const path = require('path');
const filePath = path.join('/content', 'subfolder', 'test.txt');
console.log(filePath);

const base = path.basename(filePath);  // this return the main file name in which text is write
console.log(base);

const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt'); // this return the absolute path
console.log(absolute);

