//Javascript is single threaded but handles the async operations through the event loop.
// It has two task queue. 1. Micro tasks. 2. Macro tasks
//MicroTasks: Promise.then(), catch(), finally(), queueMicrotask(), MutationObserver
//MacroTasks: setTimeout, setInterval, setImmidiate, I/O, Ui rendering


//Visual Example
console.log('1 - Start');

setTimeout(()=>{
	console.log('2 - Timeout (macro task)')
}, 0);

Promise.resolve.then(()=>{
	console.log('3 - Promise (micro task)')
});

console.log('4 - End');

// Outpput
// 1 - Start
// 4 - End
// 3 - Promise (micro task)
// 2 - Timeout (macro task)


//Real life example: Batching: This pattern used in mordern framework like react or vue.js for updating the dom

class ToDoApp {
	constructor(){
		this.todos = [];
		this.pendingUpdates = false;
	}

	addTodo(text){
		this.todos.push(text);

		// Batch DOM updates using microtask
		if(!this.pendingUpdates) {
		this.pendingUpdates = true;
		queueMicrotask(() => {
			this.renderDOM();
			this.pendingUpdates = false;
		});
		}
	}

	renderDOM() {
		console.log('Rendering:', this.todos);
		// Actual DOM manipulation here
	}
}