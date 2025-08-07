import { createTodoItem,clearInput } from './dom.js';
import { saveTodos } from './storage.js';


export function setupEvents(){

  const input =document.getElementById('todo-input');
  const addBtn = document.getElementById('add-todo');
  const list = document.getElementById('todo-list');
  const clearBtn = document.getElementById('clear-todos');


  addBtn.addEventListener('click', function() {
     const todoText = input.value.trim();
     if (todoText){
      const todo = {text: todoText, done: false};
      // Create the todo item and save it to localStorage
      createTodoItem(todo);
      saveTodos(todo);
    } else {
      alert("please enter a todo item");
    }
    clearInput();
  });

  clearBtn.addEventListener('click', function() {
    list.innerHTML = '';
    localStorage.removeItem("todoList");
  })

  input.addEventListener('keydown',function(e) {
    if (e.key === 'Enter') {
      const todoText = input.value.trim();
      if (todoText) {
        const todo = {text: todoText, done: false};
        // Create the todo item and save it to localStorage
        createTodoItem(todo);
        saveTodos(todo);
      } else {
        alert("please enter a todo item");
      }
      clearInput();
    }
  })

  window.addEventListener('load', function() {
    const todos = JSON.parse(localStorage.getItem("todoList")) || [];
    todos.forEach(todo =>{
      createTodoItem(todo);
    });
  })
}  
 

