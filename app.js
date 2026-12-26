const list = document.getElementById('list');
const form = document.getElementById('form');
const input = document.getElementById('text');
const message = document.getElementById('message');

let tasks = [];

try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
  if (Array.isArray(saved)) {
    tasks = saved.filter(item => typeof item === 'string');
  }
} catch {
  tasks = [];
}

// Save the current task list in this browser.
function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

// Display every task and give each one its own Delete button.
function render() {
  list.replaceChildren();

  tasks.forEach((taskText, index) => {
    const row = document.createElement('li');
    row.append(document.createTextNode(taskText + ' '));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete task: ${taskText}`);

    deleteButton.addEventListener('click', () => {
      tasks.splice(index, 1);
      save();
      render();
      message.textContent = 'Task deleted.';
    });

    row.append(deleteButton);
    list.append(row);
  });
}

// Add a task when the form is submitted.
form.addEventListener('submit', event => {
  event.preventDefault();

  const text = input.value.trim();

  // Do not add empty or whitespace-only tasks.
  if (!text) {
    message.textContent = 'Please enter a task before adding it.';
    input.focus();
    return;
  }

  tasks.push(text);
  save();
  render();
  input.value = '';
  message.textContent = 'Task added and saved.';
  input.focus();
});

// Show tasks loaded from this browser when the page opens.
render();
