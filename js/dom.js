import { removeTodoItem,toggleTodoDoneStatus } from './storage.js';

export function createTodoItem(todo) {
  const li = document.createElement('li');
  li.textContent = todo.text;
  li.dataset.todo = todo.text;
     if (todo.done) {
    li.classList.add('completed');
    }
        li.addEventListener("click",function() {
        li.classList.toggle('completed');
        toggleTodoDoneStatus(todo.text);
      });
      
    ajoutIcone(li);
    const list = document.getElementById('todo-list');
    list.appendChild(li);
}


export function ajoutIcone(li) {
  const icon = document.createElement('i');
  icon.className ='fa-regular fa-circle-xmark';
  icon.addEventListener('click',function(e){
    e.stopPropagation();
    removeTodoItem(li.dataset.todo)
    li.remove();
  })
  li.appendChild(icon);
}

export function clearInput() {
  const input = document.getElementById('todo-input');
  input.value = '';
}
