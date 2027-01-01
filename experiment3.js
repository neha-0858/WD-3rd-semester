const fs = require("fs");

console.log("1. Start");

fs.readFile(__filename, () => {
  console.log("4. I/O callback");
  setTimeout(() => console.log("7. setTimeout"), 0);
  setImmediate(() => console.log("6. setImmediate"));
  process.nextTick(() => console.log("5. nextTick inside I/O"));
});

process.nextTick(() => console.log("3. nextTick"));

console.log("2. End");