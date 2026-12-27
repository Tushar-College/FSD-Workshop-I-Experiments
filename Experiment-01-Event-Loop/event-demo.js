const { EventEmitter } = require("events");

const appEmitter = new EventEmitter();

appEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

appEmitter.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

appEmitter.emit("greet", "Tushar Bisht");
appEmitter.emit("exit", 0);

const buttonEmitter = new EventEmitter();

buttonEmitter.on("click", () => {
  console.log("Listener 1: button clicked");
});

buttonEmitter.on("click", () => {
  console.log("Listener 2: update interface");
});

buttonEmitter.emit("click");

console.log("1. Synchronous start");

setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback");
});

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

console.log("5. Synchronous end");