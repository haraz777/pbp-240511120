function TodoItem({ todo, onHapus, onToggle }) {
  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        <span>{todo.text}</span>
      </label>

      <button onClick={() => onHapus(todo.id)}>Hapus</button>
    </div>
  );
}

export default TodoItem;