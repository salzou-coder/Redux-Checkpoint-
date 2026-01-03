import React, { useState } from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

const ListTask = () => {
  const [filter, setFilter] = useState("all");
  const tasks = useSelector((state) => state.tasks);

  const getFilteredTasks = () => {
    switch (filter) {
      case "done":
        return tasks.filter((task) => task.isDone);
      case "notDone":
        return tasks.filter((task) => !task.isDone);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="list-task">
      <div className="filter-buttons">
        <button
          onClick={() => setFilter("all")}
          className={filter === "all" ? "filter-btn active" : "filter-btn"}
        >
          All ({tasks.length})
        </button>
        <button
          onClick={() => setFilter("notDone")}
          className={filter === "notDone" ? "filter-btn active" : "filter-btn"}
        >
          Active ({tasks.filter((t) => !t.isDone).length})
        </button>
        <button
          onClick={() => setFilter("done")}
          className={filter === "done" ? "filter-btn active" : "filter-btn"}
        >
          Completed ({tasks.filter((t) => t.isDone).length})
        </button>
      </div>

      <div className="tasks-container">
        {filteredTasks.length === 0 ? (
          <p className="no-tasks">No tasks to display</p>
        ) : (
          filteredTasks.map((task) => <Task key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
};

export default ListTask;
