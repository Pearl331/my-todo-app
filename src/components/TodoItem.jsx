import React from 'react';

function TodoItem({ task, toggleComplete, deleteTask }) {
  return (
    <li className={task.completed ? 'completed' : ''}>
      <span onClick={() => toggleComplete(task.id)}>{task.text}</span>
      <button className="del-btn" onClick={() => deleteTask(task.id)}>Delete</button>
    </li>
  );
}

export default TodoItem;