import Card from './ui/Card'
import ProgressBar from './ui/ProgressBar'
import useScrollAnimation from '../hooks/useScrollAnimation'

/**
 * Card listing one skill category with a ProgressBar per skill.
 * Bars animate from 0 to their level when the card scrolls into view.
 *
 * @param {object} props
 * @param {{ category: string, items: { name: string, level: number }[] }} props.category - Skill category from skills.js.
 */
const SkillCard = ({ category }) => {
  const { ref, inView } = useScrollAnimation()

  return (
    <Card>
      <h3 className="text-text-primary font-semibold mb-5">{category.category}</h3>
      <div ref={ref} className="space-y-4">
        {category.items.map((skill) => (
          <ProgressBar key={skill.name} label={skill.name} value={inView ? skill.level : 0} />
        ))}
      </div>
    </Card>
  )
}

export default SkillCard
