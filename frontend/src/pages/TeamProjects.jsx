export default function TeamProjects() {
  const projects =
    JSON.parse(
      localStorage.getItem("projects")
    ) || [];

  const teamProjects =
    projects.filter(
      (p) => p.type === "Team"
    );

  return (
    <div className="page">
      <h1>👥 Team Projects</h1>

      {teamProjects.map((project) => (
        <div
          key={project.id}
          className="team-card"
        >
          <h3>{project.title}</h3>

          <p>
            Assigned To:
            {" "}
            {project.assignee}
          </p>

          <p>
            Priority:
            {" "}
            {project.priority}
          </p>
        </div>
      ))}
    </div>
  );
}