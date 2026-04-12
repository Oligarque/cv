import type { SkillItemData } from '../model/types'
import RichText from './RichText'
import SkillCard from './SkillCard'

type SkillCategoryBlockProps = {
  title: string
  items: SkillItemData[]
}

function SkillCategoryBlock({ title, items }: SkillCategoryBlockProps) {
  return (
    <div className="category-block">
      <div className="skill-category">
        <h4>{title}</h4>
        {items.map((item) => (
          <SkillCard key={item.title} title={item.title}>
            <RichText segments={item.description} />
          </SkillCard>
        ))}
      </div>
    </div>
  )
}

export default SkillCategoryBlock
