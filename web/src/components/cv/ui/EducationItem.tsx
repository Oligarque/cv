type EducationItemProps = {
  period: string
  school: string
  degree: string
  details: string[]
  withAward?: boolean
}

function EducationItem({
  period,
  school,
  degree,
  details,
  withAward = false,
}: EducationItemProps) {
  return (
    <div className="col-md-6">
      <div className="education-block">
        <h5>{period}</h5>
        {withAward && (
          <span><i className="bi bi-award"></i></span>
        )}
        <h3>{school}</h3>
        <h4>{degree}</h4>
        <div className="red-divider"></div>
        {details.map((detail) => (
          <p key={detail}>{detail}</p>
        ))}
      </div>
    </div>
  )
}

export default EducationItem
