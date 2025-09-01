const express = require('express');
const path = require('path')
const app = express();

app.use(express.static(path.join(__dirname,'./public')))

app.all('/*', (req, res) => {
    res.status(404).send('Resource not Found')
});
// Here we used in express different methods if we want
// app.get
// app.post
// app.put
// app.delete
// app.all
// app.use
// app.listen

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
