import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../redux/todoSlice";
import Task from "./Task";

function ListTask() {
  const { list, filter } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const filteredList = list.filter(todo => {
    if (filter === "done") return todo.isDone;
    if (filter === "not_done") return !todo.isDone;
    return true;
  });

  return (
    <div>
      <div>
        <button onClick={() => dispatch(setFilter("all"))}>All</button>
        <button onClick={() => dispatch(setFilter("done"))}>Done</button>
        <button onClick={() => dispatch(setFilter("not_done"))}>Not Done</button>
      </div>
      {filteredList.map(todo => (
        <Task key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

export default ListTask;
