import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import type { Project } from '../types';

export function ProjectDetailPage({ project }: { project: Project }) {
  const facts = [
    ['Role', project.role],
    ['Timeframe', project.timeframe],
    ['Location', project.location],
    ['Beneficiaries', project.beneficiaries],
  ];

  return (
    <article className="mx-auto max-w-site px-5 py-10 sm:px-8 md:py-16 lg:px-12">
      <a href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-forest-800 underline-offset-4 hover:underline">
        <ArrowLeft size={16} aria-hidden="true" />
        All projects
      </a>

      <header className="mb-8 mt-6 max-w-4xl">
        <span className="rounded bg-sage-200 px-2.5 py-1 text-xs font-semibold text-forest-900">{project.status}</span>
        <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-forest-900 sm:text-5xl lg:text-6xl">{project.title}</h1>
        {project.tagline && <p className="mt-3 text-lg text-charcoal-600">{project.tagline}</p>}
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start">
        {project.coverImage && (
          <img src={project.coverImage} alt="" className="aspect-[16/9] w-full rounded-2xl bg-forest-950 object-cover" fetchPriority="high" />
        )}
        <dl className="grid grid-cols-2 gap-5 rounded-2xl border border-ivory-300 bg-ivory-100 p-5 sm:p-7 lg:grid-cols-1">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-charcoal-500">{label}</dt>
              <dd className="mt-1 font-semibold text-forest-900">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-10 max-w-3xl space-y-8 text-charcoal-700">
        <section>
          <h2 className="mb-2 font-serif text-2xl text-forest-900">Project objective</h2>
          <p className="leading-relaxed">{project.objective}</p>
        </section>
        {project.outcomes.length > 0 && (
          <section>
            <h2 className="mb-3 font-serif text-2xl text-forest-900">Reported results</h2>
            <ul className="space-y-3">
              {project.outcomes.map((outcome, index) => (
                <li key={index} className="flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 size={16} className="mt-1 shrink-0 text-forest-700" aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {project.partners.length > 0 && (
          <section>
            <h2 className="mb-3 font-serif text-2xl text-forest-900">Collaborating partners</h2>
            <ul className="flex flex-wrap gap-2">
              {project.partners.map((partner, index) => (
                <li key={index} className="rounded bg-sage-100 px-3 py-1 text-sm text-forest-900">{partner}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
