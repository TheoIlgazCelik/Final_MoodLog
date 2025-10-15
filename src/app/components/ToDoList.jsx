'use client';
import { CheckCircle2, PlusCircle, Trash2 } from 'lucide-react';
import { useState } from 'react';
import styles from './ToDoList.module.css';

export default function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (input.trim() === '') return;
    setTasks([...tasks, { text: input, completed: false }]);
    setInput('');
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className={styles.todoContainer}>
      <h2 className={styles.title}>To-Do List</h2>

      <div className={styles.inputContainer}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className={styles.input}
        />
        <button onClick={addTask} className={styles.addBtn}>
          <PlusCircle size={20} />
        </button>
      </div>

      <ul className={styles.taskList}>
        {tasks.map((task, index) => (
          <li
            key={index}
            className={`${styles.taskItem} ${
              task.completed ? styles.completed : ''
            }`}
          >
            <span onClick={() => toggleComplete(index)}>{task.text}</span>
            <div className={styles.icons}>
              <CheckCircle2
                className={styles.completeIcon}
                onClick={() => toggleComplete(index)}
              />
              <Trash2
                className={styles.deleteIcon}
                onClick={() => deleteTask(index)}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
