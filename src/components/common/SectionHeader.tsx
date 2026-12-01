import React from 'react';

interface SectionHeaderProps {
  as?: 'h1' | 'h2';
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  dark?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  as: Heading = 'h2',
  badge,
  title,
  subtitle,
  centered = false,
  dark = false
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${
          dark
            ? 'bg-forest-700/60 text-gold-300 border border-gold-400/30'
            : 'bg-sage-100 text-forest-800 border border-sage-300/60'
        }`}>
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse"></span>
          {badge}
        </div>
      )}
      <Heading className={`font-serif text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight leading-tight mb-4 ${
        dark ? 'text-ivory-100' : 'text-forest-900'
      }`}>
        {title}
      </Heading>
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed ${
          dark ? 'text-sage-200/90' : 'text-charcoal-600'
        }`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
