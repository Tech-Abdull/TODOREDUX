import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTodo, editTodo } from "../redux/todoSlice";

function Task({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(todo.description);

  const handleEdit = () => {
    dispatch(editTodo({ id: todo.id, description }));
    setIsEditing(false);
  };

  return (
    <div style={{ textDecoration: todo.isDone ? "line-through" : "none" }}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button onClick={handleEdit}>Save</button>
        </>
      ) : (
        <>
          <span>{todo.description}</span>
          <button onClick={() => dispatch(toggleTodo(todo.id))}>
            {todo.isDone ? "Undo" : "Done"}
          </button>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
    </div>
  );
}

export default Task;
