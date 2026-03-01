
function showSection(id){
  document.querySelectorAll('section').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Planner
function addTask(){
  const input = document.getElementById('taskInput');
  const task = input.value;
  if(!task) return;
  let tasks = JSON.parse(localStorage.getItem('tasks')||'[]');
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
  input.value='';
}

function renderTasks(){
  let tasks = JSON.parse(localStorage.getItem('tasks')||'[]');
  const list = document.getElementById('taskList');
  list.innerHTML='';
  tasks.forEach((t,i)=>{
    list.innerHTML += `<li>${t} <button onclick="deleteTask(${i})">X</button></li>`;
  });
}

function deleteTask(i){
  let tasks = JSON.parse(localStorage.getItem('tasks'));
  tasks.splice(i,1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}
renderTasks();

// Chat
function sendMessage(){
  const msg = document.getElementById('chatInput').value;
  const file = document.getElementById('fileInput').files[0];
  const chatBox = document.getElementById('chatBox');

  if(msg) chatBox.innerHTML += `<p>${msg}</p>`;

  if(file){
    const reader = new FileReader();
    reader.onload = function(e){
      chatBox.innerHTML += `<p>Attachment: <a href="${e.target.result}" download="${file.name}">${file.name}</a></p>`;
    }
    reader.readAsDataURL(file);
  }
}

// Peer Requests
function sendPeerRequest(){
  const name = document.getElementById('peerName').value;
  if(!name) return;
  const list = document.getElementById('peerRequests');
  list.innerHTML += `<li>Request sent to ${name}</li>`;
}

// Reminders
function setReminder(){
  const time = new Date(document.getElementById('reminderTime').value).getTime();
  const now = new Date().getTime();
  const diff = time - now;
  if(diff > 0){
    setTimeout(()=>{
      new Notification("Study Time!");
      document.getElementById('alarmSound').play();
    }, diff);
    alert("Reminder set!");
  }
}
