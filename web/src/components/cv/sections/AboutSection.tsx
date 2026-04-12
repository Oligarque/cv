import { ABOUT_DATA } from '../model/cv.data'
import RichText from '../ui/RichText'

function AboutSection() {
  return (
    <section id="about" className="container-fluid">
      <div className="col-8 col-lg-4 profile-picture">
        <img src={ABOUT_DATA.profileImage} alt={ABOUT_DATA.profileAlt} className="rounded-circle" />
      </div>
      <div className="heading">
        <h1>{ABOUT_DATA.title}</h1>
        <h3>{ABOUT_DATA.subtitle}</h3>
        <a href={ABOUT_DATA.cvHref} className="button1">
          {ABOUT_DATA.cvLabel}
        </a>
      </div>
      <div className="about-card">
        {ABOUT_DATA.paragraphs.map((paragraph, index) => (
          <p key={index} className="aboutme">
            <RichText segments={paragraph} />
          </p>
        ))}
      </div>
    </section>
  )
}

export default AboutSection
