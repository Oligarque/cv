import SkillCategoryBlock from '../ui/SkillCategoryBlock'
import { SKILLS_LEFT_COLUMN, SKILLS_RIGHT_COLUMN } from '../model/cv.data'

function SkillsSection() {
  return (
    <section id="skills">
      <div className="red-divider"></div>
      <div className="heading">
        <h2>Competences</h2>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-12 col-lg-6">
            {SKILLS_LEFT_COLUMN.map((category) => (
              <SkillCategoryBlock
                key={category.title}
                title={category.title}
                items={category.items}
              />
            ))}
          </div>

          <div className="col-12 col-lg-6">
            {SKILLS_RIGHT_COLUMN.map((category) => (
              <SkillCategoryBlock
                key={category.title}
                title={category.title}
                items={category.items}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
