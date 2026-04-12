import { HOBBIES } from '../model/cv.data'

function HobbiesSection() {
  return (
    <section id="loisirs">
      <div className="container">
        <div className="white-divider"></div>
        <div className="heading">
          <h2>Loisirs</h2>
        </div>
        <div className="row">
          {HOBBIES.map((hobby) => (
            <div key={hobby.title} className="col-md-6">
              <div className="hobby-card">
                <h3>{hobby.title}</h3>
                <p>{hobby.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HobbiesSection
