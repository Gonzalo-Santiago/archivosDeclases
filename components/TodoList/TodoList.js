import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Aprender React', completed: false },
    { id: 2, text: 'Construir una App', completed: false },
    { id: 3, text: 'Modularizar componentes', completed: false }
  ]);

  const [inputValue, setInputValue] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="todo-container">
      <h2 className="todo-title">Mi Lista de Tareas</h2>

      <form onSubmit={handleAddTask} className="todo-form">
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Escribe una nueva tarea..."
          className="todo-input"
        />
        <button type="submit" className="todo-add-btn">＋</button>
      </form>

      <ul className="todo-list">
        {tasks.map(task => (
          <li key={task.id} className={`todo-item ${task.completed ? 'completed' : ''}`}>
            <span 
              className="todo-text"
              onClick={() => handleToggleComplete(task.id)}
            >
              {task.text}
            </span>
            <div className="todo-actions">
              <button 
                className={`icon-btn ${task.completed ? 'checked' : ''}`} 
                onClick={() => handleToggleComplete(task.id)}
                title="Marcar completada"
              >
                {task.completed ? '☑️' : '✅'}
              </button>
              <button 
                className="icon-btn delete" 
                onClick={() => handleDeleteTask(task.id)}
                title="Eliminar tarea"
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
