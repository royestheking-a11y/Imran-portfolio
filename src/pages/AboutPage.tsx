import React from 'react';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

export const AboutPage: React.FC = () => {
  const { profile } = useCMS();
  const portrait = profile.secondaryPortraitUrl || profile.portraitUrl || '/aboutme.avif';
  const fieldPhotos = (profile.aboutImages || []).filter(
    image => image.url && image.url !== portrait && !image.url.includes('images.unsplash.com/')
  );
  const photos = fieldPhotos.length ? fieldPhotos : [{
    url: '/cover.avif',
    caption: 'UN climate negotiations with the CVF and V20 delegation.',
  }];

  return (
    <div className="bg-ivory-100">
      <section className="bg-forest-900 text-ivory-100">
        <div className="mx-auto grid max-w-site items-center gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:py-16 lg:gap-20 lg:px-12 lg:py-20">
          <div className="max-w-2xl">
            <h1 className="font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              {profile.aboutHeadline || `About ${profile.name}`}
            </h1>
            <p className="mt-5 max-w-lg border-l-2 border-gold-400 pl-4 font-serif text-2xl leading-snug text-gold-200 sm:text-3xl">
              {profile.aboutIntro || 'Bringing Bangladesh’s community climate work into global policy discussions.'}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-sage-200">
              {profile.titles.slice(1, 3).join(" · ") || profile.titles[0]}
            </p>
            {profile.location && (
              <p className="mt-4 flex items-center gap-2 text-sm text-sage-200">
                <MapPin size={16} className="text-gold-300" aria-hidden="true" />
                {profile.location}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href="/projects" className="inline-flex items-center gap-2 rounded-lg bg-ivory-100 px-5 py-3 text-sm font-bold text-forest-900 hover:bg-gold-100">
                Explore projects <ArrowRight size={16} aria-hidden="true" />
              </a>
              {profile.cvUrl && !profile.cvUrl.startsWith('#') && (
                <a href={profile.cvUrl} className="inline-flex items-center gap-2 text-sm font-semibold text-ivory-100 underline decoration-gold-400 underline-offset-4 hover:text-gold-200">
                  Read CV <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              <a href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-ivory-100 underline decoration-gold-400 underline-offset-4 hover:text-gold-200">
                Get in touch <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <img
            src={portrait}
            alt={profile.name}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-xl border border-gold-400/35 bg-forest-950 object-cover object-top sm:aspect-[5/4] md:aspect-[4/5]"
          />
        </div>
      </section>

      <div className="mx-auto max-w-site space-y-16 px-5 py-14 sm:px-8 md:space-y-20 md:py-20 lg:px-12">
        <section aria-labelledby="about-bio" className="grid gap-6 border-b border-ivory-400 pb-12 md:grid-cols-[1fr_2fr] md:gap-12 md:pb-16">
          <h2 id="about-bio" className="max-w-xs font-serif text-4xl leading-tight tracking-tight text-forest-900 lg:text-5xl">
            From local adaptation to global policy
          </h2>
          <div className="max-w-[68ch] space-y-4 text-base leading-relaxed text-charcoal-700 md:text-lg md:leading-relaxed">
            {profile.bioFull.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm font-bold text-forest-800">
              <a href="/experience" className="underline underline-offset-4 hover:text-forest-600">Career timeline</a>
              <a href="/global-representation" className="underline underline-offset-4 hover:text-forest-600">Global engagements</a>
            </div>
          </div>
        </section>

        <section aria-labelledby="about-field" className="space-y-6">
          <h2 id="about-field" className="font-serif text-4xl tracking-tight text-forest-900">Climate work in photos</h2>
          <div className={photos.length === 1 ? 'max-w-4xl' : 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'}>
            {photos.map(photo => (
              <figure key={photo.url}>
                <img src={photo.url} alt={photo.caption} loading="lazy" className="aspect-[16/9] w-full rounded-xl bg-forest-950 object-cover" />
                <figcaption className="mt-3 text-sm leading-relaxed text-charcoal-600">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="about-approach" className="grid gap-8 rounded-2xl bg-sage-100 p-6 sm:p-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12 lg:p-12">
          <div className="space-y-6">
            <h2 id="about-approach" className="font-serif text-4xl tracking-tight text-forest-900">Mission and vision</h2>
            <div className="space-y-4 text-sm leading-relaxed text-charcoal-700 sm:text-base">
              <p><strong className="text-forest-900">Mission.</strong> {profile.mission}</p>
              <p><strong className="text-forest-900">Vision.</strong> {profile.vision}</p>
            </div>
          </div>
          {profile.values.length > 0 && (
            <div className="border-t border-sage-300 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h3 className="font-serif text-2xl text-forest-900">Leadership principles</h3>
              <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {profile.values.map(value => (
                  <li key={value.title}>
                    <h4 className="text-sm font-bold text-forest-900">{value.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal-700">{value.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
