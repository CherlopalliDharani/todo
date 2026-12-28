// Day 18 — To-Do app. State + actions + render(). Fill in each TODO, then Run checks.

/* ---------- STATE ---------- */
let todos = [];
let nextId = 1;

// Used by the checks (and handy in the Console). Leave as is.
function getTodos() {
  return todos;
}

/* ---------- Elements ---------- */
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');
const remaining = document.getElementById('remaining');

/* ---------- Step 2: render + add ---------- */
function render() {
  list.innerHTML = '';
  for (const todo of todos) {
    const li = document.createElement('li');
    li.className = todo.done ? 'todo done' : 'todo';
    li.dataset.id = todo.id;
    // TODO: add <input type="checkbox" class="toggle"> (checked when done),
    //       <span class="text"> with todo.text (textContent), and <button class="delete">✕</button>
    li.innerHTML = `<input type="checkbox" class="toggle" ${todo.done ? 'checked' : ''}><span class="text"></span><button class="delete">✕</button>`;
    li.querySelector('.text').textContent = todo.text;
    list.appendChild(li);
  }
  // TODO: remaining.textContent = `${count of not-done todos} remaining`
  remaining.textContent = `${todos.filter(t => !t.done).length} remaining`;
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  todos.push({ id: nextId++, text: trimmed, done: false });
  render();
}

// TODO: addBtn click -> addTodo(input.value); input.value = ''
addBtn.addEventListener('click', () => {
  addTodo(input.value);
  input.value = '';
});

// TODO: Enter key in input -> same
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTodo(input.value);
    input.value = '';
  }
});

/* ---------- Step 3: toggle + delete ---------- */
function toggleTodo(id) {
  // TODO: find by id, flip done, render()
  const todo = todos.find(t => t.id === id);
  if (todo) todo.done = !todo.done;
  render();
}

function deleteTodo(id) {
  // TODO: todos = todos.filter(...); render()
  todos = todos.filter(t => t.id !== id);
  render();
}

// TODO: one click listener on #todo-list (event delegation):
//   const li = event.target.closest('li.todo'); if (!li) return;
//   const id = Number(li.dataset.id);
//   .toggle -> toggleTodo(id) ; .delete -> deleteTodo(id)
list.addEventListener('click', (event) => {
  const li = event.target.closest('li.todo');
  if (!li) return;
  const id = Number(li.dataset.id);
  if (event.target.classList.contains('toggle')) toggleTodo(id);
  if (event.target.classList.contains('delete')) deleteTodo(id);
});

render();
