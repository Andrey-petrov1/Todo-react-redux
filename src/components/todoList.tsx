import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { toggleTodo, removeTodo, clearCompleted } from "../store/todoSlice";
import { useState } from "react";
import "../App.css";

const TodoList = () => {
   const todos = useSelector((state: RootState) => state.todos.todos);
   const dispatch = useDispatch();
   const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

   const filteredTodos = todos.filter((todo) => {
      if (filter === "all") return true;
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
   });

   const remaining = todos.filter((todo) => !todo.completed).length;

   return (
      <div className="todo-container">
         {filteredTodos.map((todo) => (
            <div
               key={todo.id}
               className={`todo-item ${todo.completed ? "completed" : ""}`}
            >
               <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch(toggleTodo(todo.id))}
               />
               <span>{todo.title}</span>
               <button onClick={() => dispatch(removeTodo(todo.id))}>×</button>
            </div>
         ))}

         <div className="todo-controls">
            <div className="filters">
               <button
                  className={`filter-all ${filter === "all" ? "active" : ""}`}
                  onClick={() => setFilter("all")}
               >
                  All
               </button>
               <button
                  className={`filter-active ${
                     filter === "active" ? "active" : ""
                  }`}
                  onClick={() => setFilter("active")}
               >
                  Active
               </button>
               <button
                  className={`filter-completed ${
                     filter === "completed" ? "active" : ""
                  }`}
                  onClick={() => setFilter("completed")}
               >
                  Completed
               </button>
            </div>
         </div>

         <div className="todo-footer">
            <p className="remaining">{remaining} items left</p>
            <button
               className="clear-btn"
               onClick={() => dispatch(clearCompleted())}
            >
               Clear completed
            </button>
         </div>
      </div>
   );
};

export default TodoList;
