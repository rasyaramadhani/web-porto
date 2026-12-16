import SkillCard from "./SkillCard";
import { categories } from "./skillsData";

export default function SkillsBento(props) {
  return (
    <div className="skills-bento">
      {categories.map((category, index) => (
        <SkillCard key={category.title} category={category} index={index} {...props} />
      ))}
    </div>
  );
}
