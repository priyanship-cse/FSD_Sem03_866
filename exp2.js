const EventEmitter = require('events');

const button = new EventEmitter();

// Click event
button.on('click', () => {
    console.log("Button Clicked!");
});

// Mouseover event
button.on('mouseover', () => {
    console.log("Mouse is over the button");
});

// Trigger events
button.emit('click');
button.emit('mouseover');