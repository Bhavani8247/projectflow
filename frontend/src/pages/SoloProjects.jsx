export default function SoloProjects() {
  const projects =
    JSON.parse(
      localStorage.getItem("projects")
    ) || [];

  const soloProjects =
    projects.filter(
      (p) => p.type === "Solo"
    );

  return (
    <div className="page">
      <h1>👤 Solo Projects</h1>

      {soloProjects.map((project) => (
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