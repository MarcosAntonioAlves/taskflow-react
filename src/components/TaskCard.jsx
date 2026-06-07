export default function TaskCard({ task, onDelete, onStatusChange, onEdit }) {
  return (
    <div className="task-card">
      <div>
        <h3>{task.title}</h3>

        <p className={`status ${task.status.replace(" ", "-")}`}>
          {task.status}
        </p>

        <small className="task-date">Criada em: {task.createdAt}</small>
      </div>

      <div className="task-actions">
        <button onClick={onStatusChange} className="status-btn">
          Alterar Status
        </button>

        <button onClick={onEdit} className="edit-btn">
          Editar
        </button>

        <button onClick={onDelete} className="delete-btn">
          Excluir
        </button>
      </div>
    </div>
  );
}
