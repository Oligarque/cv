import EducationItem from '../ui/EducationItem'
import { EDUCATION_ITEMS } from '../model/cv.data'

function EducationSection() {
  return (
    <section id="education">
      <div className="container">
        <div className="red-divider"></div>
        <div className="heading">
          <h2>Education</h2>
        </div>
        <div className="row">
          {EDUCATION_ITEMS.map((item) => (
            <EducationItem
              key={`${item.school}-${item.period}-${item.degree}`}
              period={item.period}
              school={item.school}
              degree={item.degree}
              details={item.details}
              withAward={item.withAward}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default EducationSection
