import { Hero, Newsletter } from '../components';
import { CheckCircle } from 'lucide-react';

export function About() {
  return (
    <main>
      <Hero
        title="Our Story"
        subtitle="Where Passion Meets Fragrance Since 2010"
      />

      {/* Our Mission */}
      <section className="py-24 bg-luxe-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <h2 className="section-title mb-6">Our Mission</h2>
              <p className="text-luxe-light/80 text-lg mb-6 leading-relaxed">
                At LUXE SCENT, we believe fragrance is more than a product—it's an art form,
                an emotion, a memory. Our mission is to create exquisite perfumes that celebrate
                the beauty of life's most precious moments.
              </p>
              <p className="text-luxe-light/80 text-lg mb-6 leading-relaxed">
                Since our founding in 2010, we've been committed to crafting fragrances that
                tell stories, evoke emotions, and inspire confidence. Every bottle represents
                years of expertise, the finest ingredients, and an unwavering dedication to excellence.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1582005212444-660f1d67a3f7?w=500&h=500&fit=crop"
                alt="LUXE SCENT Heritage"
                className="rounded-sm shadow-2xl shadow-luxe-gold/20 w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-luxe-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Our Core Values</h2>
            <p className="section-subtitle">
              These principles guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Authenticity',
                description: 'We stay true to our heritage while embracing innovation',
              },
              {
                title: 'Quality',
                description: 'Only the finest ingredients and meticulous craftsmanship',
              },
              {
                title: 'Sustainability',
                description: 'Ethically sourced materials and eco-conscious practices',
              },
              {
                title: 'Luxury',
                description: 'Premium experience that celebrates life\'s finest moments',
              },
            ].map((value) => (
              <div key={value.title} className="bg-luxe-black rounded-sm p-8 text-center hover:border-b-2 border-luxe-gold transition">
                <CheckCircle className="text-luxe-gold mx-auto mb-4" size={40} />
                <h3 className="text-xl font-serif font-bold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-luxe-light/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-24 bg-luxe-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-16">Our Journey</h2>

          <div className="space-y-12">
            {[
              {
                year: '2010',
                title: 'Founded',
                description: 'LUXE SCENT is established by Master Perfumer Jean-Pierre Moreau with a vision to create timeless fragrances.',
              },
              {
                year: '2013',
                title: 'First Collection',
                description: 'Launch of our signature collection, receiving critical acclaim from fragrance experts worldwide.',
              },
              {
                year: '2016',
                title: 'International Expansion',
                description: 'LUXE SCENT opens boutiques in 15 countries across Europe, Asia, and America.',
              },
              {
                year: '2019',
                title: 'Sustainability Initiative',
                description: 'Commitment to 100% ethical sourcing and eco-friendly packaging in all operations.',
              },
              {
                year: '2023',
                title: 'Digital Presence',
                description: 'Launch of our luxury e-commerce platform, serving customers worldwide with premium service.',
              },
              {
                year: '2026',
                title: 'Future Vision',
                description: 'Expanding our heritage while championing innovation in the art of fragrance.',
              },
            ].map((milestone, index) => (
              <div key={milestone.year} className="relative flex gap-8">
                {/* Timeline dot */}
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-luxe-gold rounded-full mt-1 mb-8"></div>
                  {index < 5 && (
                    <div className="w-1 h-32 bg-gradient-to-b from-luxe-gold to-luxe-gold/20"></div>
                  )}
                </div>

                {/* Content */}
                <div className="pb-8">
                  <p className="text-luxe-gold text-sm font-semibold uppercase tracking-wide mb-2">
                    {milestone.year}
                  </p>
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-luxe-light/70">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-24 bg-luxe-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Our Artisans</h2>
            <p className="section-subtitle">
              Led by master perfumers and craftspeople dedicated to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Jean-Pierre Moreau',
                role: 'Master Perfumer & Founder',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
              },
              {
                name: 'Sophie Laurent',
                role: 'Creative Director',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
              },
              {
                name: 'Marco Rossi',
                role: 'Senior Ingredient Specialist',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
              },
            ].map((member) => (
              <div key={member.name} className="text-center group">
                <div className="relative overflow-hidden rounded-sm mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-luxe-gold font-semibold text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </main>
  );
}
