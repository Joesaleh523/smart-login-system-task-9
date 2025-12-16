// ^ HTML ELEMENTS
var addBtn = document.querySelector('#addBtn');
var taskInput = document.querySelector('#taskInput');
var todosContainer = document.querySelector('#todosContainer');

  var API_KEY = '680bc69b60a208ee1fdf4a27';

function clearInput() {
  taskInput.value = '';
}

function addTodo() {
  var req = new XMLHttpRequest();

  req.open('POST', 'https://todos.routemisr.com/api/v1/todos');

  req.setRequestHeader('Content-Type', 'application/json');

  req.send(
    JSON.stringify({
      title: taskInput.value,
      apiKey: API_KEY,
    })
  );

  clearInput();

  req.addEventListener('load', function () {
    getTodos();
  });
}

function getTodos() {
  var req = new XMLHttpRequest();

  req.open('GET', `https://todos.routemisr.com/api/v1/todos/${API_KEY}`);

  req.send();

  req.addEventListener('load', function () {
    var todos = JSON.parse(req.response).todos;

    console.log(todos);

    displayTodos(todos);
  });
}

function displayTodos(todos) {
  var todosAsString = '';
  for (var i = 0; i < todos.length; i++) {
    todosAsString += `
            <div class="row bg-dark rounded-2 text-white h3 py-3">
          <div class="col-3">
            <div class="inner">${i + 1}</div>
          </div>
          <div class="col-6">
            <div class="inner ${
              todos[i].completed ? 'text-decoration-line-through' : ''
            }">${todos[i].title}</div>
          </div>
          <div class="col-3">
            <div class="inner">
              <i
              onclick="doneTodo('${todos[i]._id}')"
                class="fa-regular fa-pen-to-square pointer p-1 text-warning"
              ></i>
              <i 
              onclick="deleteTodo('${todos[i]._id}')"
              class="fa-regular fa-trash-can pointer p-1 text-danger"></i>
            </div>
          </div>
        </div>`;
  }
  todosContainer.innerHTML = todosAsString;
}

function deleteTodo(id) {
  var req = new XMLHttpRequest();

  req.open('DELETE', 'https://todos.routemisr.com/api/v1/todos');

  req.setRequestHeader('Content-Type', 'application/json');

  req.send(
    JSON.stringify({
      todoId: id,
    })
  );

  req.addEventListener('load', function () {
    getTodos();
  });
}

function doneTodo(id) {
  var req = new XMLHttpRequest();

  req.open('PUT', 'https://todos.routemisr.com/api/v1/todos');

  req.setRequestHeader('Content-Type', 'application/json');

  req.send(
    JSON.stringify({
      todoId: id,
    })
  );

  req.addEventListener('load', function () {
    console.log(req.response);
    getTodos();
  });
}

getTodos();

addBtn.addEventListener('click', addTodo);
