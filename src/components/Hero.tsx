import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  ctaText?: string;
  ctaLink?: string;
}

export function Hero({
  title,
  subtitle,
  backgroundImage,
  ctaText = 'Explore Collection',
  ctaLink = '/shop',
}: HeroProps) {
  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20"
      style={{
        backgroundImage: backgroundImage
          ? `linear-gradient(135deg, rgba(15, 15, 15, 0.85) 0%, rgba(15, 15, 15, 0.85) 100%), url(${backgroundImage})`
          : 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-luxe-gold/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-luxe-gold/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Content */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 animate-fade-in">
          {title}
        </h1>

        {subtitle && (
          <p className="text-xl sm:text-2xl text-luxe-light/80 mb-12 max-w-2xl mx-auto animate-slide-up font-light tracking-wide">
            {subtitle}
          </p>
        )}

        <Link
          to={ctaLink}
          className="btn-luxury inline-flex items-center gap-3 animate-slide-up"
          style={{ animationDelay: '0.2s' }}
        >
          {ctaText}
          <ArrowRight size={20} />
        </Link>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-luxe-black to-transparent"></div>
    </section>
  );
}
