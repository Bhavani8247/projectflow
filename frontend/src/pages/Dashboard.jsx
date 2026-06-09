import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [projectName, setProjectName] = useState("");
  const [assignee, setAssignee] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [projectType, setProjectType] = useState("Team");
  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem("projects");

    return savedProjects
      ? JSON.parse(savedProjects)
      : [
          {
            id: 1,
            title: "Website Redesign",
            status: "progress",
            assignee: "Bhavani",
            priority: "High",
            comments: [
  "Create homepage",
  "Review navbar",
  "Deploy website"
],
          },
          {
            id: 2,
            title: "Frontend Development",
            status: "review",
            assignee: "John",
            priority: "Medium",
            comments: [
  "Build login page",
  "Fix dashboard"
],
          },
          {
            id: 3,
            title: "Project Testing",
            status: "done",
            assignee: "Alice",
            priority: "Low",
            comments: [
  "Testing completed"
],
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem(
      "projects",
      JSON.stringify(projects)
    );
  }, [projects]);

  const addProject = () => {
    if (!projectName.trim()) {
      alert("Please enter project name");
      return;
    }

    const newProject = {
  id: Date.now(),
  title: projectName,
  status: "todo",
  assignee: assignee || "Unassigned",
  priority,
  type: projectType,
  comments: [],
};

    setProjects([...projects, newProject]);

    setProjectName("");
    setAssignee("");
    setPriority("Medium");
  };

  const deleteProject = (id) => {
    setProjects(
      projects.filter((project) => project.id !== id)
    );
  };
  const goToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
  const moveProject = (id) => {
    setProjects(
      projects.map((project) => {
        if (project.id !== id) return project;

        if (project.status === "todo") {
          return {
            ...project,
            status: "progress",
          };
        }

        if (project.status === "progress") {
          return {
            ...project,
            status: "review",
          };
        }

        if (project.status === "review") {
          return {
            ...project,
            status: "done",
          };
        }

        return project;
      })
    );
  };

  const moveBack = (id) => {
  setProjects(
    projects.map((project) => {
      if (project.id !== id) return project;

      if (project.status === "done") {
        return {
          ...project,
          status: "review",
        };
      }

      if (project.status === "review") {
        return {
          ...project,
          status: "progress",
        };
      }

      if (project.status === "progress") {
        return {
          ...project,
          status: "todo",
        };
      }

      return project;
    })
  );
};

const addComment = (id) => {
  const comment = prompt("Enter comment");

  if (!comment) return;

  setProjects(
    projects.map((project) => {
      if (project.id !== id) return project;

      return {
        ...project,
        comments: [
          ...project.comments,
          comment,
        ],
      };
    })
  );
};
  const todo = projects.filter(
    (project) => project.status === "todo"
  );

  const progress = projects.filter(
    (project) => project.status === "progress"
  );

  const review = projects.filter(
    (project) => project.status === "review"
  );

  const done = projects.filter(
    (project) => project.status === "done"
  );

  const totalProjects = projects.length;
  const activeProjects = progress.length + review.length;
  const completedProjects = done.length;

  const renderCard = (project) => (
    <div key={project.id} className="task-card">
      <h4>{project.title}</h4>

      <p>👤 {project.assignee}</p>
      <p>
  {project.type === "Team"
    ? "👥 Team Project"
    : "👤 Solo Project"}
</p>
      <span
        className={`priority ${project.priority.toLowerCase()}`}
      >
        {project.priority}
      </span>

      <div className="comments">
  💬 {project.comments.length} Comments

  {project.comments.length > 0 && (
    <ul className="comment-list">
      {project.comments.map(
        (comment, index) => (
          <li key={index}>
            {comment}
          </li>
        )
      )}
    </ul>
  )}
</div>

      <div className="card-actions">
        <button
  className="comment-btn"
  onClick={() =>
    addComment(project.id)
  }
>
  💬 Comment
</button>

  {project.status !== "todo" && (
    <button
      className="back-btn"
      onClick={() =>
        moveBack(project.id)
      }
    >
      ← Back
    </button>
  )}

  {project.status !== "done" && (
    <button
      className="move-btn"
      onClick={() =>
        moveProject(project.id)
      }
    >
      Next →
    </button>
  )}

  <button
    className="delete-btn"
    onClick={() =>
      deleteProject(project.id)
    }
  >
    Delete
  </button>

</div>
    </div>
  );

  return (
    <div className="layout">
      <aside className="sidebar">
  <h2>🚀 ProjectFlow</h2>

  <ul>
    <li>
  <a
    href="#top"
    onClick={() =>
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }
  >
    📊 Dashboard
  </a>
</li>

    <li>
      <a href="#projects">📁 Projects</a>
    </li>

    <li>
  <Link to="/team-projects">
    👥 Team Projects
  </Link>
</li>

<li>
  <Link to="/solo-projects">
    👤 Solo Projects
  </Link>
</li>
  </ul>
</aside>

      <main
  id="top"
  className="content"
>
        <div className="header">
          <div>
            <h1>Good Evening 👋</h1>
            <p>Manage your team's projects</p>
          </div>

          <div className="profile">
            <div className="avatar">B</div>
            <span>Bhavani</span>
          </div>
        </div>

        <div className="stats">
          <div className="stat-card">
            <h2>{totalProjects}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h2>{activeProjects}</h2>
            <p>Active Tasks</p>
          </div>

          <div className="stat-card">
            <h2>{completedProjects}</h2>
            <p>Completed</p>
          </div>
        </div>

        <div className="create-project">
          <input
            type="text"
            placeholder="Project Name"
            value={projectName}
            onChange={(e) =>
              setProjectName(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Assign To"
            value={assignee}
            onChange={(e) =>
              setAssignee(e.target.value)
            }
          />

          <select
  value={priority}
  onChange={(e) =>
    setPriority(e.target.value)
  }
>
  <option>High</option>
  <option>Medium</option>
  <option>Low</option>
</select>

<select
  value={projectType}
  onChange={(e) =>
    setProjectType(e.target.value)
  }
>
  <option>Team</option>
  <option>Solo</option>
</select>

<button onClick={addProject}>
  Add Project
</button>

          <button onClick={addProject}>
            Add Project
          </button>
        </div>

        <div id="projects" className="workflow">


  <div className="workflow-stage">
    <h3>📝 Todo</h3>

    <div className="workflow-cards">
      {todo.map(renderCard)}
    </div>
  </div>

  

  <div className="workflow-stage">
    <h3>🚀 In Progress</h3>

    <div className="workflow-cards">
      {progress.map(renderCard)}
    </div>
  </div>

  

  <div className="workflow-stage">
    <h3>🔍 Review</h3>

    <div className="workflow-cards">
      {review.map(renderCard)}
    </div>
  </div>

  

  <div className="workflow-stage">
    <h3>✅ Done</h3>

    <div className="workflow-cards">
      {done.map(renderCard)}
    </div>
  </div>

</div>
      </main>
    </div>
  );
}