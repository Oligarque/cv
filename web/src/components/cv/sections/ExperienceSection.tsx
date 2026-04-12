import ExperienceItem from '../ui/ExperienceItem'
import { EXPERIENCE_ITEMS } from '../model/cv.data'

function ExperienceSection() {
  return (
    <section id="experience">
      <div className="container">
        <div className="white-divider"></div>
        <div className="heading">
          <h2>Experience Professionnelle</h2>
        </div>
        <ul className="timeline">
          {EXPERIENCE_ITEMS.map((experience) => (
            <ExperienceItem
              key={`${experience.role}-${experience.period}`}
              organization={experience.organization}
              role={experience.role}
              period={experience.period}
              tasks={experience.tasks}
              inverted={experience.inverted}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ExperienceSection
