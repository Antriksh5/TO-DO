// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDe97axFhibdsjzG3HWRxayEeBG69ItpAI",
  authDomain: "todo-time-manager.firebaseapp.com",
  projectId: "todo-time-manager",
  storageBucket: "todo-time-manager.firebasestorage.app",
  messagingSenderId: "790554498411",
  appId: "1:790554498411:web:45c1a67d8ce1fc44c1282e"
};

// Initialize Firebase (ONLY ONCE)
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Add task
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const timeInput = document.getElementById("timeInput");

  const task = taskInput.value;
  const time = timeInput.value;

  if (!task || !time) return;

  db.collection("tasks").add({
    task: task,
    time: time,
    completed: false
  });

  taskInput.value = "";
  timeInput.value = "";
}

// Load tasks in realtime
db.collection("tasks").onSnapshot(snapshot => {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  snapshot.forEach(doc => {
    const data = doc.data();

    const li = document.createElement("li");
    li.innerHTML = `
      ${data.task} ⏰ ${data.time}
      <button onclick="deleteTask('${doc.id}')">❌</button>
    `;

    list.appendChild(li);
  });
});

// Delete task
function deleteTask(id) {
  db.collection("tasks").doc(id).delete();
}
