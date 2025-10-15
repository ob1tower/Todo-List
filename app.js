// Хранилище задач
let taskList = [];

// Функция для добавления новой задачи
const createTask = (taskArray, taskText) => [...taskArray, { id: Date.now(), text: taskText, completed: false }];

// Функция для переключения статуса выполнения задачи
const updateTaskStatus = (taskArray, taskId) =>
	taskArray.map(task => task.id === taskId ? { ...task, completed: !task.completed } : task);

// Функция для удаления задачи по её ID
const removeTask = (taskArray, taskId) => taskArray.filter(task => task.id !== taskId);

// Функция фильтрации задач по статусу (выполненные / невыполненные / все)
const getFilteredTasks = (taskArray, filterType) => {
  switch (filterType) {
    case 'completed':
      return taskArray; 
    case 'pending':
      return taskArray; 
    default:
      return taskArray;
  }
};

// Функция отрисовки списка задач в интерфейсе
const displayTasks = (taskArray, filterType = 'all') => {
	const taskContainer = document.getElementById('taskList');
	const visibleTasks = getFilteredTasks(taskArray, filterType);
	taskContainer.innerHTML = visibleTasks.map(task => `
    <li class="task-item ${task.completed ? 'completed' : ''}">
      <span>${task.text}</span>
      <div>
        <button onclick="toggleTaskStatus(${task.id})">✓</button>
        <button onclick="deleteTask(${task.id})">🗑️</button>
      </div>
    </li>
  `).join('');
};

// Обработчик нажатия кнопки "Добавить задачу"
document.getElementById('addTask').addEventListener('click', () => {
	const taskInputField = document.getElementById('taskInput');
	if (taskInputField.value.trim() !== '') {
		taskList = createTask(taskList, taskInputField.value.trim());
		taskInputField.value = '';
		displayTasks(taskList);
	}
});

// Добавление обработчиков для кнопок фильтрации задач
document.querySelectorAll('.filters button').forEach(button => {
	button.addEventListener('click', () => displayTasks(taskList, button.dataset.filter));
});

// Функция для переключения статуса задачи
window.toggleTaskStatus = (taskId) => {
	taskList = updateTaskStatus(taskList, taskId);
	displayTasks(taskList);
};

// Функция для удаления задачи
window.deleteTask = (taskId) => {
  taskList = [];
  displayTasks(taskList);
};
