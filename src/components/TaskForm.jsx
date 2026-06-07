import { useState, useEffect } from "react";
import TaskCard from "./TaskCard";

export default function TaskForm() {
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("Todas");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const totalTasks = tasks.length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "Em andamento"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Concluída"
  ).length;

  const progress =
    totalTasks === 0
      ? 0
      : (completedTasks / totalTasks) * 100;

  function addTask() {
    if (!task.trim()) return;

    if (editingId) {
      const updatedTasks = tasks.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: task,
            }
          : item
      );

      setTasks(updatedTasks);
      setEditingId(null);
      setTask("");

      return;
    }

    const newTask = {
      id: Date.now(),
      title: task,
      status: "Pendente",
      createdAt: new Date().toLocaleString("pt-BR"),
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  function deleteTask(id) {
    const newTasks = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(newTasks);
  }

  function changeStatus(id) {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            status:
              task.status === "Pendente"
                ? "Em andamento"
                : task.status === "Em andamento"
                ? "Concluída"
                : "Pendente",
          }
        : task
    );

    setTasks(updatedTasks);
  }

  function editTask(task) {
    setTask(task.title);
    setEditingId(task.id);
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "Todas" || task.status === filter;

    const matchesSearch =
      task.title
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const sortedTasks = [...filteredTasks].sort(
    (a, b) => b.id - a.id
  );

  return (
    <main className="container">

      <div className="stats-container">

        <div className="stat-card">
          <h3>Total</h3>
          <span>{totalTasks}</span>
        </div>

        <div className="stat-card">
          <h3>Em andamento</h3>
          <span>{inProgressTasks}</span>
        </div>

        <div className="stat-card">
          <h3>Concluídas</h3>
          <span>{completedTasks}</span>
        </div>

      </div>

      <div className="progress-section">

        <div className="progress-header">
          <h3>Progresso Geral</h3>
          <span>{Math.round(progress)}%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p>
          {completedTasks} de {totalTasks} tarefas concluídas
        </p>

      </div>

      <div className="task-form">

        <input
          type="text"
          placeholder={
            editingId
              ? "Editando tarefa..."
              : "Digite uma tarefa..."
          }
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          {editingId ? "Salvar" : "Adicionar"}
        </button>

      </div>

      <div className="search-box">

        <input
          type="text"
          placeholder="🔍 Buscar tarefa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="filter-buttons">

        <button onClick={() => setFilter("Todas")}>
          Todas
        </button>

        <button onClick={() => setFilter("Pendente")}>
          Pendentes
        </button>

        <button onClick={() => setFilter("Em andamento")}>
          Em andamento
        </button>

        <button onClick={() => setFilter("Concluída")}>
          Concluídas
        </button>

      </div>

      <div className="tasks-list">

        {sortedTasks.length === 0 ? (
          <p className="empty-message">
            Nenhuma tarefa encontrada.
          </p>
        ) : (
          sortedTasks.map((item) => (
            <TaskCard
              key={item.id}
              task={item}
              onDelete={() => deleteTask(item.id)}
              onStatusChange={() => changeStatus(item.id)}
              onEdit={() => editTask(item)}
            />
          ))
        )}

      </div>

    </main>
  );
}