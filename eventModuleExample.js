const EventEmmitter = require("node:events");

const emitter = new EventEmmitter();

emitter.on('order-pizza', (size, topping)=>{ // listner
    console.log(`${size} pizza with ${topping} Order placed...`);
})

emitter.emit('order-pizza', "large", 'paneer'); // event