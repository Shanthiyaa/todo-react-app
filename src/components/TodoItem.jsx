import { useState } from "react";

export default function TodoItem({ todo, deleteTodo, updateTodo }) {
  const [editMode, setEditMode] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const saveEdit = () => {
    updateTodo(todo.id, newText);
    setEditMode(false);
  };

  return (
    <li className="todo">
      {editMode ? (
        <>
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button onClick={saveEdit}>Save</button>
        </>
      ) : (
        <>
          <span>{todo.text}</span>
          <button onClick={() => setEditMode(true)}>Edit</button>
        </>
      )}

      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
    </li>
  );
}
