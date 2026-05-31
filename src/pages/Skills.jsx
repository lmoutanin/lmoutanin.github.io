import skills from '../data/skills'
import SectionTitle from '../components/ui/SectionTitle'
import SkillCard from '../components/SkillCard'

const Skills = () => (
  <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">
    <SectionTitle eyebrow="Compétences" title="Mon stack technique" />
    <div className="grid sm:grid-cols-2 gap-6">
      {skills.map((cat) => (
        <SkillCard key={cat.category} category={cat} />
      ))}
    </div>
  </main>
)

export default Skills
