const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("greet", (name) => console.log(`Hello, ${name}!`));
emitter.on("exit", () => console.log("Goodbye! Exiting..."));

emitter.emit("greet", "Student");
emitter.emit("exit");