const { writeFileSync } = require('fs');
const path = require('path')
for(let i=0; i<10000; i++){
    writeFileSync(
        path.join(__dirname, 'content', 'big.txt') , 
        `Hello World ${i}\n`,
         {flag:'a'})
}