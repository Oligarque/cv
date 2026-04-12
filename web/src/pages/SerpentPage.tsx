import { useEffect, useMemo, useRef, useState } from 'react'
import BackButton from '../components/common/BackButton'
import useScrollToTop from '../hooks/useScrollToTop'
import './serpent.css'

type Cell = {
  x: number
  y: number
}

type Direction = 'up' | 'down' | 'left' | 'right'

const GRID_SIZE = 20
const INITIAL_SNAKE: Cell[] = [
  { x: 8, y: 10 },
  { x: 7, y: 10 },
  { x: 6, y: 10 },
]

function randomFood(excluded: Cell[]): Cell {
  while (true) {
    const next = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }

    const blocked = excluded.some((cell) => cell.x === next.x && cell.y === next.y)
    if (!blocked) {
      return next
    }
  }
}

function nextHead(head: Cell, direction: Direction): Cell {
  if (direction === 'up') return { x: head.x, y: head.y - 1 }
  if (direction === 'down') return { x: head.x, y: head.y + 1 }
  if (direction === 'left') return { x: head.x - 1, y: head.y }
  return { x: head.x + 1, y: head.y }
}

function isOpposite(a: Direction, b: Direction): boolean {
  return (
    (a === 'up' && b === 'down') ||
    (a === 'down' && b === 'up') ||
    (a === 'left' && b === 'right') ||
    (a === 'right' && b === 'left')
  )
}

function SerpentPage() {
  useScrollToTop()
  const [snake, setSnake] = useState<Cell[]>(INITIAL_SNAKE)
  const [direction, setDirection] = useState<Direction>('right')
  const [nextDirection, setNextDirection] = useState<Direction>('right')
  const [food, setFood] = useState<Cell>(() => randomFood(INITIAL_SNAKE))
  const [running, setRunning] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const directionRef = useRef<Direction>('right')

  const speedMs = useMemo(() => {
    const base = 160
    const min = 80
    const acceleration = Math.min(score * 2, 80)
    return Math.max(min, base - acceleration)
  }, [score])

  useEffect(() => {
    directionRef.current = direction
  }, [direction])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const map: Record<string, Direction | undefined> = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
      }

      const wanted = map[event.key]
      if (!wanted) {
        return
      }

      event.preventDefault()
      setRunning(true)
      setNextDirection((current) => {
        if (isOpposite(directionRef.current, wanted) || isOpposite(current, wanted)) {
          return current
        }
        return wanted
      })
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!running || gameOver) {
      return
    }

    const intervalId = window.setInterval(() => {
      setSnake((currentSnake) => {
        const currentHead = currentSnake[0]
        const appliedDirection = nextDirection
        const head = nextHead(currentHead, appliedDirection)

        setDirection(appliedDirection)

        const hitWall =
          head.x < 0 ||
          head.y < 0 ||
          head.x >= GRID_SIZE ||
          head.y >= GRID_SIZE

        const hitSelf = currentSnake.some((part) => part.x === head.x && part.y === head.y)

        if (hitWall || hitSelf) {
          setGameOver(true)
          setRunning(false)
          return currentSnake
        }

        const ateFood = head.x === food.x && head.y === food.y
        const nextSnake = [head, ...currentSnake]

        if (ateFood) {
          setScore((value) => value + 1)
          setFood(randomFood(nextSnake))
          return nextSnake
        }

        nextSnake.pop()
        return nextSnake
      })
    }, speedMs)

    return () => window.clearInterval(intervalId)
  }, [food, gameOver, nextDirection, running, speedMs])

  const restart = () => {
    setSnake(INITIAL_SNAKE)
    setDirection('right')
    setNextDirection('right')
    setFood(randomFood(INITIAL_SNAKE))
    setRunning(false)
    setGameOver(false)
    setScore(0)
    directionRef.current = 'right'
  }

  return (
    <main className="serpent-page">
      <header className="serpent-header">
        <h1>Serpent</h1>
        <p>Prototype React du mini-jeu Snake. Fleches clavier pour jouer.</p>
        <div className="serpent-actions">
          <button type="button" onClick={() => setRunning((v) => !v)}>
            {running ? 'Pause' : 'Lancer'}
          </button>
          <button type="button" onClick={restart}>Reinitialiser</button>
          <BackButton />
        </div>
      </header>

      <section className="serpent-board-wrapper">
        <div className="serpent-stats">
          <p>Score: {score}</p>
          <p>Vitesse: {Math.round(1000 / speedMs)} cases/s</p>
          {gameOver && <p className="game-over">Partie terminee</p>}
        </div>
        <div
          className="serpent-board"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
            const x = index % GRID_SIZE
            const y = Math.floor(index / GRID_SIZE)
            const isHead = snake[0].x === x && snake[0].y === y
            const isBody = snake.slice(1).some((part) => part.x === x && part.y === y)
            const isFood = food.x === x && food.y === y

            const className = isHead
              ? 'cell head'
              : isBody
                ? 'cell body'
                : isFood
                  ? 'cell food'
                  : 'cell'

            return <div key={`${x}-${y}`} className={className}></div>
          })}
        </div>
      </section>
    </main>
  )
}

export default SerpentPage
