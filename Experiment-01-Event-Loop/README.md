# Experiment 01: Node.js Event-Driven Programming and Event Loop

- **Aim:** Demonstrate custom `EventEmitter` events (`greet`, `exit`), DOM-like event listeners, and Node.js event loop ordering (`process.nextTick()`, `setTimeout()`, `setImmediate()`).
- **Run:** `npm start` (or `node event-demo.js`)
- **Result:** Synchronous logs print first, followed by `process.nextTick()`, while `setTimeout(0)` and `setImmediate()` may swap order across runs when scheduled from the main module.