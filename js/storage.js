export function saveTodos({text,done}){
  const todo = {text, done};
  const todos = JSON.parse(localStorage.getItem("todoList")) || [];
  todos.push(todo);
  localStorage.setItem("todoList", JSON.stringify(todos));
}

export function removeTodoItem(text) {
  let todos = JSON.parse(localStorage.getItem("todoList")) || [];
  todos = todos.filter(todo => todo.text !==text);
  localStorage.setItem("todoList", JSON.stringify(todos));
}

export function toggleTodoDoneStatus(text) {
  const todos = JSON.parse(localStorage.getItem("todoList")) || [];
  const updatedTodos = todos.map(todo => todo.text === text ? {...todo,done: !todo.done} : todo);
  localStorage.setItem("todoList", JSON.stringify(updatedTodos));
}