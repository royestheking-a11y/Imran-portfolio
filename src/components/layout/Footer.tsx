import React from 'react';
import { useCMS } from '../../context/CMSContext';
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Globe,
  Sliders,
  ShieldCheck,
  Award,
  Heart
} from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const { profile } = useCMS();

  return (
    <footer className="bg-forest-950 text-ivory-200 border-t border-forest-900 pt-16 pb-12">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-forest-800/80">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-forest-800 text-gold-300 flex items-center justify-center font-serif text-xl font-bold border border-gold-400/20">
                IH
              </div>
              <div>
                <h3 className="font-serif text-2xl text-ivory-100 font-bold tracking-tight">
                  {profile.name}
                </h3>
                <p className="text-xs text-sage-300 font-medium tracking-wider uppercase">
                  Climate Leadership · Multilateral Policy
                </p>
              </div>
            </div>

            <p className="text-sm text-sage-200/80 leading-relaxed max-w-sm">
              Bridging frontline climate vulnerabilities in Bangladesh with international multilateral climate negotiations through evidence-based action, GIS modeling, and decentralized youth leadership.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-forest-900 hover:bg-forest-800 border border-forest-700/60 flex items-center justify-center text-sage-200 hover:text-gold-300 transition-colors"
                aria-label="Imran Hossain on LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0-.01-3.28 1.64 1.64 0 0 0 .01 3.28m1.4 9.74v-8.37H5.06v8.37z" />
                </svg>
              </a>

              <a
                href={profile.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-forest-900 hover:bg-forest-800 border border-forest-700/60 flex items-center justify-center text-sage-200 hover:text-gold-300 transition-colors"
                aria-label="Imran Hossain on X / Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="w-9 h-9 rounded-full bg-forest-900 hover:bg-forest-800 border border-forest-700/60 flex items-center justify-center text-sage-200 hover:text-gold-300 transition-colors"
                aria-label="Email Imran Hossain"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Col 1 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-4 font-mono">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-sage-200/80">
              <li>
                <button
                  onClick={() => navigate('/about')}
                  className="hover:text-gold-300 transition-colors"
                >
                  About Imran
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/experience')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Professional Career
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/global-representation')}
                  className="hover:text-gold-300 transition-colors"
                >
                  UN & Global Summits
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/projects')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Field Projects & Impact
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/awards-fellowships')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Awards & Fellowships
                </button>
              </li>
            </ul>
          </div>

          {/* Nav Col 2 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-4 font-mono">
              Engagement
            </h4>
            <ul className="space-y-2 text-sm text-sage-200/80">
              <li>
                <button
                  onClick={() => navigate('/education-training')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Education & Training
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/leadership-volunteering')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Volunteering & ESN
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/media-publications')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Media & Policy Briefs
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/gallery')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Photo Archives & Field
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/contact')}
                  className="hover:text-gold-300 transition-colors"
                >
                  Collaboration Inquiry
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-4 font-mono">
              Direct Contact
            </h4>
            <div className="space-y-3 text-sm text-sage-200/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>Dhaka, Bangladesh</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {profile.email}
                </a>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => navigate('/admin')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-forest-900 border border-forest-800 text-gold-300 hover:bg-forest-800 transition-colors"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Admin CMS Panel</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sage-300/70">
          <div>
            © {new Date().getFullYear()} Imran Hossain. All verified credentials, impact metrics, and documentation protected.
          </div>
          <div className="flex items-center gap-6">
            <span>Climate Leadership & Innovation</span>
            <span>•</span>
            <span>Nature-Led Editorial Minimalism</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
