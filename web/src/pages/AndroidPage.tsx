import BackButton from '../components/common/BackButton'
import useScrollToTop from '../hooks/useScrollToTop'
import './android.css'

type AndroidProject = {
  title: string
  image: string
  apk: string
  description: string
}

const projects: AndroidProject[] = [
  {
    title: 'Hello World',
    image: '/projects/android/images/hello_world.jpg',
    apk: '/projects/android/apk/helloworld.apk',
    description: 'Application simple pour decouvrir les vues Android et la personnalisation de couleurs.',
  },
  {
    title: 'Dizainier',
    image: '/projects/android/images/dizainier.jpg',
    apk: '/projects/android/apk/dizainier.apk',
    description: 'Conversion et affichage de nombres en ecriture hexadecimale.',
  },
  {
    title: 'Nuancier RVB',
    image: '/projects/android/images/nuancier_RVB.jpg',
    apk: '/projects/android/apk/nuancier.apk',
    description: 'Dosage de Rouge Vert Bleu et recuperation du code hexadecimal des couleurs.',
  },
  {
    title: 'Cercles',
    image: '/projects/android/images/cercles.jpg',
    apk: '/projects/android/apk/cercles.apk',
    description: 'Dessin de formes sur canvas avec composants Android personnalises.',
  },
  {
    title: 'Taches',
    image: '/projects/android/images/tasks.jpg',
    apk: '/projects/android/apk/taches.apk',
    description: 'Liste de taches avec gestion de donnees et interface de type RecyclerView.',
  },
]

function AndroidPage() {
  useScrollToTop()
  return (
    <div className="android-page">
      <header className="android-header">
        <h1>Portfolio d&apos;Applications Android</h1>
        <BackButton />
      </header>

      <main className="android-grid">
        {projects.map((project) => (
          <article key={project.title} className="android-card">
            <a href={project.apk}>
              <img src={project.image} alt={project.title} className="img-thumbnail" />
            </a>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <a className="download-btn" href={project.apk}>Telecharger APK</a>
          </article>
        ))}
      </main>
    </div>
  )
}

export default AndroidPage
