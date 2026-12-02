import { technologyCategories, technologyMarks } from "@/data/technologies";
import { Reveal } from "@/components/Reveal";

export function TechnologyToolkit() {
  return (
    <div className="toolkit-block">
      <div className="toolkit-heading"><span className="section-kicker">TECHNOLOGY TOOLKIT</span><p>Technologies supplied for Gideon’s toolkit.</p></div>
      <div className="toolkit-categories">
        {technologyCategories.map(({ title, icon: CategoryIcon, technologies }, index) => (
          <Reveal key={title} delay={index * 45}>
            <section className="toolkit-category" aria-labelledby={`technology-category-${index}`}>
              <h3 id={`technology-category-${index}`}><CategoryIcon size={16} aria-hidden="true" />{title}</h3>
              <ul>{technologies.map(({ name, mark }) => {
                const MarkIcon = technologyMarks[name];
                return <li className="technology-card" key={name}><span className="technology-mark" aria-hidden="true"><MarkIcon size={19} strokeWidth={1.7} /><b>{mark}</b></span><span>{name}</span></li>;
              })}</ul>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
