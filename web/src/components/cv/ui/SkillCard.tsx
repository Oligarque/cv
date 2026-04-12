import type { ReactNode } from 'react'

type SkillCardProps = {
  title: string
  children: ReactNode
}

function SkillCard({ title, children }: SkillCardProps) {
  return (
    <div className="skill-card">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  )
}

export default SkillCard
