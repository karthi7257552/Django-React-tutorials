import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const API_URL = "http://127.0.0.1:8000/api/tasks/";
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all"); 

  // Fetch tasks
  useEffect(() => {
    axios.get(API_URL)
      .then(res => setTasks(res.data))
      .catch(err => console.error(err));
  }, []);

  // Add new task
  const addTask = () => {
    if (!newTask.trim()) return;
    axios.post(API_URL, { title: newTask, completed: false })
      .then(res => setTasks([...tasks, res.data]));
    setNewTask("");
  };

  // Delete task
  const deleteTask = (id) => {
    axios.delete(`${API_URL}${id}/`)
      .then(() => setTasks(tasks.filter(task => task.id !== id)));
  };

  // Toggle complete
  const toggleComplete = (task) => {
    axios.put(`${API_URL}${task.id}/`, { ...task, completed: !task.completed })
      .then(res => setTasks(tasks.map(t => t.id === task.id ? res.data : t)));
  };

  // Edit task
  const saveEdit = (id) => {
    const task = tasks.find(t => t.id === id);
    axios.put(`${API_URL}${id}/`, { ...task, title: newTask })
      .then(res => {
        setTasks(tasks.map(t => t.id === id ? res.data : t));
        setEditId(null);
        setNewTask("");
      });
  };

  // Filtered tasks
  const filteredTasks = tasks.filter(task =>
    filter === "all" ? true :
    filter === "completed" ? task.completed :
    !task.completed
  );

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h1>To-Do App 📝</h1>

      {/* Input */}
      <input
        type="text"
        value={newTask}
        onChange={e => setNewTask(e.target.value)}
        placeholder="Enter a task..."
      />
      {editId ? (
        <button onClick={() => saveEdit(editId)}>Save</button>
      ) : (
        <button onClick={addTask}>Add</button>
      )}

      {/* Filters */}
      <div style={{ margin: "10px 0" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      {/* Task List */}
      <ul>
        {filteredTasks.map(task => (
          <li key={task.id} style={{ marginBottom: "10px" }}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                marginRight: "10px"
              }}
              onClick={() => toggleComplete(task)}
            >
              {task.title}
            </span>
            <button onClick={() => { setEditId(task.id); setNewTask(task.title); }}>✏️</button>
            <button onClick={() => deleteTask(task.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
