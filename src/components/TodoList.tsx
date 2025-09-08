import { Todo } from "../types";

interface Props {
  todo: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

const TodoItem: React.FC<Props> = ({ todo, toggleTodo, deleteTodo }) => {
  return (
    <div className="todo-item">
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <span className={todo.completed ? "completed" : ""}>{todo.text}</span>
      </label>
      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
        ❌
      </button>
    </div>
  );
};

export default TodoItem;
