import { useState } from 'react'
import BackButton from '../components/common/BackButton'
import useScrollToTop from '../hooks/useScrollToTop'
import './actrices.css'

type ActressItem = {
  name: string
  movies: string[]
}

const actresses: ActressItem[] = [
  { name: 'Scarlett Johansson', movies: ['Lucy', 'The Island', 'Lost in Translation'] },
  { name: 'Natalie Portman', movies: ['Black Swan', 'Star Wars', 'Leon'] },
  { name: 'Jessica Alba', movies: ['Awake', 'Sin City', 'Fantastic Four'] },
  { name: 'Rachel McAdams', movies: ['The Notebook', 'The Vow', "The Time Traveler's Wife"] },
  { name: 'Marion Cotillard', movies: ["Jeux d'enfants", 'Les Petits Mouchoirs', 'Inception'] },
]

function ActricesPage() {
  useScrollToTop()
  const [openedIndex, setOpenedIndex] = useState(2)

  const handleToggle = (index: number) => {
    setOpenedIndex((current) => (current === index ? -1 : index))
  }

  return (
    <div className="actrices-page">
      <header>
        <h1>Top 5 des meilleures actrices</h1>
        <BackButton />
      </header>

      <section id="main-menu">
        <ul>
          {actresses.map((actress, index) => {
            const opened = openedIndex === index
            return (
              <li key={actress.name} className={opened ? 'opened' : ''}>
                <button type="button" className="images" onClick={() => handleToggle(index)} aria-label={actress.name}>
                  <div className="bw"></div>
                  <div className="color"></div>
                </button>
                <div className="description">
                  <h2>{actress.name}</h2>
                  <h3>Ses meilleurs films</h3>
                  {actress.movies.map((movie) => (
                    <p key={movie}>{movie}</p>
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section id="buttons-menu">
        <ul>
          {actresses.map((actress, index) => (
            <li
              key={actress.name}
              className={`button ${openedIndex === index ? 'hovered' : ''}`}
              onClick={() => handleToggle(index)}
            >
              {actress.name}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default ActricesPage
