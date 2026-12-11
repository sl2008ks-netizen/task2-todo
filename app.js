const STORAGE_KEY = 'focus-list-tasks';

const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const emptyState = document.querySelector('#empty-state');
const emptyTitle = document.querySelector('#empty-title');
const emptyCopy = document.querySelector('#empty-copy');
const clearCompletedButton = document.querySelector('#clear-completed');
const progressBar = document.querySelector('#progress-bar');
const progressTrack = document.querySelector('.progress-track');
const progressText = document.querySelector('#progress-text');
const allCount = document.querySelector('#all-count');
const activeCount = document.querySelector('#active-count');
const completedCount = document.querySelector('#completed-count');
const filterButtons = document.querySelectorAll('.filter-button');

let tasks = loadTasks();
let activeFilter = 'all';

function loadTasks() {
  try {
    const storedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(storedTasks) ? storedTasks : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createTask(title) {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
}

function getVisibleTasks() {
  if (activeFilter === 'active') return tasks.filter((task) => !task.completed);
  if (activeFilter === 'completed') return tasks.filter((task) => task.completed);
  return tasks;
}

function formatTaskTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function checkIcon() {
  return '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.2 3.1 3.1L13 4.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

function renderTasks() {
  const visibleTasks = getVisibleTasks();
  taskList.replaceChildren();

  visibleTasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `task-item${task.completed ? ' is-complete' : ''}`;
    item.dataset.taskId = task.id;
    item.innerHTML = `
      <button class="check-button" type="button" data-action="toggle" aria-label="Mark ${escapeHtml(task.title)} as ${task.completed ? 'not complete' : 'complete'}">
        ${checkIcon()}
      </button>
      <span class="task-text">${escapeHtml(task.title)}</span>
      <time class="task-time" datetime="${task.createdAt}">${formatTaskTime(task.createdAt)}</time>
      <button class="delete-button" type="button" data-action="delete" aria-label="Delete ${escapeHtml(task.title)}">×</button>
    `;
    taskList.append(item);
  });

  const hasTasksToShow = visibleTasks.length > 0;
  emptyState.classList.toggle('is-hidden', hasTasksToShow);
  if (!hasTasksToShow) {
    const copy = {
      all: ['A clear start.', 'Add your first task and take one small step forward.'],
      active: ['You are all caught up.', 'There are no open tasks right now.'],
      completed: ['Nothing checked off yet.', 'Finish a task and it will appear here.'],
    }[activeFilter];
    emptyTitle.textContent = copy[0];
    emptyCopy.textContent = copy[1];
  }

  updateSummary();
}

function updateSummary() {
  const completed = tasks.filter((task) => task.completed).length;
  const active = tasks.length - completed;
  const percentage = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  allCount.textContent = tasks.length;
  activeCount.textContent = active;
  completedCount.textContent = completed;
  progressText.textContent = `${completed} of ${tasks.length} complete`;
  progressBar.style.width = `${percentage}%`;
  progressTrack.setAttribute('aria-valuenow', percentage);
  progressTrack.setAttribute('aria-valuetext', `${percentage}% complete`);
}

function escapeHtml(value) {
  const element = document.createElement('span');
  element.textContent = value;
  return element.innerHTML;
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;
  tasks.unshift(createTask(title));
  saveTasks();
  taskInput.value = '';
  taskInput.focus();
  renderTasks();
});

taskList.addEventListener('click', (event) => {
  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) return;

  const item = actionButton.closest('[data-task-id]');
  const task = tasks.find((entry) => entry.id === item.dataset.taskId);
  if (!task) return;

  if (actionButton.dataset.action === 'toggle') task.completed = !task.completed;
  if (actionButton.dataset.action === 'delete') tasks = tasks.filter((entry) => entry.id !== task.id);
  saveTasks();
  renderTasks();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => filterButton.classList.toggle('is-active', filterButton === button));
    renderTasks();
  });
});

clearCompletedButton.addEventListener('click', () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

document.querySelector('#current-day').textContent = new Intl.DateTimeFormat(undefined, { weekday: 'long' }).format(new Date());
document.querySelector('#current-date').textContent = new Intl.DateTimeFormat(undefined, { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());
renderTasks();
