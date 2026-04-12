import BackButton from '../components/common/BackButton'
import useScrollToTop from '../hooks/useScrollToTop'
import './voyage.css'

const steps = [
  {
    id: 'step-1',
    title: 'Planifier',
    text: 'Confiez-nous vos reves devasion : en famille ou entre amis, nous trouverons la formule qui comblera vos attentes.',
  },
  {
    id: 'step-2',
    title: 'Organiser',
    text: 'Beneficiez de lexpertise de nos specialistes de chaque destination, ils vous accompagnent dans la realisation de votre voyage.',
  },
  {
    id: 'step-3',
    title: 'Voyager',
    text: 'Nous nous chargeons dassurer votre securite et de veiller a votre pleine serenite tout au long de votre voyage.',
  },
]

function VoyagePage() {
  useScrollToTop()
  return (
    <div className="voyage-page">
      <header>
        <div className="wrapper">
          <h1>Travel Agency<span className="orange">.</span></h1>
          <nav>
            <ul>
              <li><a href="#main-image">Accueil</a></li>
              <li><a href="#steps">Destinations</a></li>
              <li><a href="#possibilities">Circuits</a></li>
              <li><a href="#contact">Contact</a></li>

            </ul>
          </nav>
        </div>
      </header>

      <section id="main-image">
        <div className="wrapper">
          <h2>Organisez votre<br /><strong>voyage sur mesure</strong></h2>
          <a href="#contact" className="button-1">Par ici</a>
        </div>
      </section>

      <section id="steps">
        <div className="wrapper">
          <ul>
            {steps.map((step) => (
              <li key={step.id} id={step.id}>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </li>
            ))}
            <div className="clear"></div>
          </ul>
        </div>
      </section>

      <section id="possibilities">
        <div className="wrapper possibilities-grid">
          <article style={{ backgroundImage: 'url(/projects/voyage/images/article-image-1.jpg)' }}>
            <div className="overlay">
              <h4>Partez en famille</h4>
              <p><small>Offrez le meilleur a ceux que vous aimez et partagez des moments fabuleux !</small></p>
              <a href="#" className="button-2">Plus d&apos;infos</a>
            </div>
          </article>

          <article style={{ backgroundImage: 'url(/projects/voyage/images/article-image-2.jpg)' }}>
            <div className="overlay">
              <h4>Envie de s'evader</h4>
              <p><small>Parfois un peu d'evasion serait le bienvenue et ferait le plus grand bien !</small></p>
              <a href="#" className="button-2">Plus d&apos;infos</a>
            </div>
          </article>
        </div>
      </section>

      <section id="contact">
        <div className="wrapper contact-wrap">
          <h3>Contactez-nous</h3>
          <p>
            Chez Travel Agency nous savons que voyager est une aventure humaine mais egalement un engagement
            financier important pour vous.
          </p>
          <form onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="name">Nom</label>
            <input type="text" id="name" placeholder="Votre nom" />
            <label htmlFor="email">Email</label>
            <input type="text" id="email" placeholder="Votre email" />
            <input type="submit" value="OK" className="button-3" />
          </form>
        </div>
      </section>

      <footer>
        <div className="wrapper">
          <div style={{ marginBottom: '1.5rem' }}>
            <BackButton />
          </div>
          <h1>Travel Agency<span className="orange">.</span></h1>
          <div className="copyright">Copyright © Tous droits reserves.</div>
        </div>
      </footer>
    </div>
  )
}

export default VoyagePage
