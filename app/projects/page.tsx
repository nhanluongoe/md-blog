import Card from '@/components/project-card';
import projectsData from './data/projectsData';

export default function Projects() {
  return (
    <section>
      <h1 className="font-semibold text-4xl mb-8 tracking-tight">Projects</h1>
      <div className="-m-4 grid md:grid-cols-2">
        {' '}
        {projectsData.map((d) => (
          <Card
            key={d.title}
            title={d.title}
            repo={d.repo}
            description={d.description}
            year={d.year}
            href={d.href}
          />
        ))}
      </div>
    </section>
  );
}
