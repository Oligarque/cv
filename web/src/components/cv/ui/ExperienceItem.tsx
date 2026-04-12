type ExperienceItemProps = {
  organization: string
  role: string
  period: string
  tasks: string[]
  inverted?: boolean
}

function ExperienceItem({
  organization,
  role,
  period,
  tasks,
  inverted = false,
}: ExperienceItemProps) {
  const containerClass = inverted
    ? 'timeline-panel-container-inverted'
    : 'timeline-panel-container'

  return (
    <li>
      <div className="timeline-badge">
        <span><i className="bi bi-briefcase"></i></span>
      </div>
      <div className={containerClass}>
        <div className="timeline-panel">
          <div className="timeline-heading">
            <h3>{organization}</h3>
            <h4>{role}</h4>
            <p className="text-muted">
              <span><i className="bi bi-clock-history"></i></span> {period}
            </p>
          </div>
          <div className="timeline-body">
            {tasks.map((task) => (
              <p key={task}>{task}</p>
            ))}
          </div>
        </div>
      </div>
    </li>
  )
}

export default ExperienceItem
