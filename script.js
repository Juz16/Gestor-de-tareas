const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';
  if(tasks.length === 0){
    taskList.innerHTML = '<p>No hay tareas agregadas.</p>';
    return;
  }
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    
    li.innerHTML = `
        <div class="task-details">
         <p class="task-title">
      ${task.title}
      <span class="task-status ${task.completed ? 'status-completed' : 'status-progress'}">
        ${task.completed ? 'Completado' : 'En progreso'}
      </span>
         </p>
         <p class="task-desc">${task.description || ''}</p>
        <p class="task-date">Fecha límite: ${task.dueDate}</p>
         </div>
         <div class="btn-group">
         <button class="btn-small btn-complete">${task.completed ? 'Desmarcar' : 'Completar'}</button>
         <button class="btn-small btn-delete">Eliminar</button>
         </div>
    `;

    li.querySelector('.btn-complete').addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    li.querySelector('.btn-delete').addEventListener('click', () => {
      if(confirm('¿Seguro que quieres eliminar esta tarea?')){
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      }
    });

    taskList.appendChild(li);
  });
}

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const newTask = {
    title: taskForm.title.value.trim(),
    description: taskForm.description.value.trim(),
    dueDate: taskForm.dueDate.value,
    completed: false,
  };
  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskForm.reset();
});

renderTasks();

