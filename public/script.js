let boards = JSON.parse(localStorage.getItem('boards')) || [
  { id: 1, name: "To Do", tasks: ["Design homepage", "Fix login bug"] },
  { id: 2, name: "In Progress", tasks: ["Build API"] },
  { id: 3, name: "Done", tasks: ["Deploy to server"] }
];

function save() {
  localStorage.setItem('boards', JSON.stringify(boards));
}

function render() {
  const container = document.getElementById('boards');
  container.innerHTML = boards.map(board => `
    <div class="board" ondrop="drop(event)" ondragover="allowDrop(event)" data-id="${board.id}">
      <h3>${board.name} <small onclick="addTask(${board.id})" class="add-task">+ Add task</small></h3>
      ${board.tasks.map((task, i) => `
        <div class="task" draggable="true" ondragstart="drag(event)" data-board="${board.id}" data-index="${i}">
          ${task}
        </div>
      `).join('')}
    </div>
  `).join('');
}

function addBoard() {
  const name = prompt("Board name:");
  if (name) {
    boards.push({ id: Date.now(), name, tasks: [] });
    save(); render();
  }
}

function addTask(boardId) {
  const text = prompt("Task name:");
  if (text) {
    const board = boards.find(b => b.id == boardId);
    board.tasks.push(text);
    save(); render();
  }
}

function allowDrop(e) { e.preventDefault(); }
function drag(e) {
  e.dataTransfer.setData("task", e.target.innerText);
  e.dataTransfer.setData("from", e.target.parentElement.dataset.id);
  e.dataTransfer.setData("index", e.target.dataset.index);
}
function drop(e) {
  e.preventDefault();
  const task = e.dataTransfer.getData("task");
  const fromBoardId = e.dataTransfer.getData("from");
  const toBoardId = e.target.closest('.board').dataset.id;

  if (fromBoardId !== toBoardId) {
    const fromBoard = boards.find(b => b.id == fromBoardId);
    fromBoard.tasks = fromBoard.tasks.filter(t => t !== task);
    
    const toBoard = boards.find(b => b.id == toBoardId);
    toBoard.tasks.push(task);
    
    save(); render();
  }
}

render();