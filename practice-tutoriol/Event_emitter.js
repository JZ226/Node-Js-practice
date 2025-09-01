const EventEmitter = require('events');
const emitter = new EventEmitter();
emitter.on('response', (name,id)=> {
    console.log(`Data received Name is:${name} and ID is:${id}`);
})

// emitter.emit('response');
emitter.emit('response','jahanzaib',50)