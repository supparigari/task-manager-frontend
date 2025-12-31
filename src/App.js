import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/tasks")
      .then(res => setTasks(res.data));
  }, []);

  const addTask = () => {
    if (!task) return;
    axios.post("http://localhost:5000/tasks", { task })
      .then(() => {
        setTasks([...tasks, { task }]);
        setTask("");
      });
  };

  const deleteTask = (index) => {
    axios.delete(`http://localhost:5000/tasks/${index}`)
      .then(() => {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTasks(newTasks);
      });
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Task Manager</h2>

      <input
        value={task}
        onChange={e => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t, i) => (
          <li key={i}>
            {t.task}
            <button onClick={() => deleteTask(i)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
