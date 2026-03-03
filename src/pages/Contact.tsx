import { Hero, Newsletter } from '../components';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <main>
      <Hero
        title="Get in Touch"
        subtitle="We'd love to hear from you. Contact us with any questions or inquiries."
      />

      <section className="py-24 bg-luxe-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            {/* Contact Info Cards */}
            {[
              {
                icon: Mail,
                title: 'Email',
                content: 'hello@luxescent.com',
                subtext: 'We reply within 24 hours',
              },
              {
                icon: Phone,
                title: 'Phone',
                content: '+1 (555) 123-4567',
                subtext: 'Mon-Fri, 9 AM - 6 PM EST',
              },
              {
                icon: MapPin,
                title: 'Visit Us',
                content: '123 Luxury Avenue',
                subtext: 'New York, NY 10001',
              },
            ].map((contactItem) => (
              <div
                key={contactItem.title}
                className="bg-luxe-dark rounded-sm p-8 hover:border-l-4 border-luxe-gold transition"
              >
                <div className="mb-6">
                  <contactItem.icon className="text-luxe-gold" size={40} />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">
                  {contactItem.title}
                </h3>
                <p className="text-luxe-light font-semibold mb-2">
                  {contactItem.content}
                </p>
                <p className="text-luxe-light/60 text-sm">{contactItem.subtext}</p>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto bg-luxe-dark rounded-sm p-12">
            <h2 className="text-3xl font-serif font-bold text-white mb-2 text-center">
              Send us a Message
            </h2>
            <p className="text-luxe-light/70 text-center mb-8">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="px-6 py-4 bg-luxe-black border border-luxe-gold/30 rounded-sm text-luxe-light placeholder:text-luxe-light/40 focus:outline-none focus:border-luxe-gold transition"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="px-6 py-4 bg-luxe-black border border-luxe-gold/30 rounded-sm text-luxe-light placeholder:text-luxe-light/40 focus:outline-none focus:border-luxe-gold transition"
                />
              </div>

              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-luxe-black border border-luxe-gold/30 rounded-sm text-luxe-light focus:outline-none focus:border-luxe-gold transition"
              >
                <option value="" disabled hidden>
                  Subject
                </option>
                <option value="inquiry">General Inquiry</option>
                <option value="order">Order Status</option>
                <option value="feedback">Feedback</option>
                <option value="partnership">Partnership</option>
                <option value="other">Other</option>
              </select>

              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-6 py-4 bg-luxe-black border border-luxe-gold/30 rounded-sm text-luxe-light placeholder:text-luxe-light/40 focus:outline-none focus:border-luxe-gold transition resize-none"
              ></textarea>

              <button type="submit" className="btn-luxury w-full flex items-center justify-center gap-3">
                <Send size={20} />
                Send Message
              </button>

              {submitted && (
                <div className="bg-luxe-gold/20 border border-luxe-gold/50 rounded-sm p-4 text-luxe-gold text-center animate-fade-in">
                  ✓ Thank you! Your message has been sent. We'll get back to you soon.
                </div>
              )}
            </form>
          </div>

          {/* Map Placeholder */}
          <div className="mt-16 bg-luxe-dark rounded-sm overflow-hidden h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="text-luxe-gold mx-auto mb-4" size={48} />
              <p className="text-luxe-light/70">
                Map integration would go here
              </p>
              <p className="text-luxe-light/50 text-sm mt-2">
                123 Luxury Avenue, New York, NY 10001
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-luxe-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-16">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: 'What is your return policy?',
                a: 'We offer a 30-day money-back guarantee on all purchases. If you\'re not completely satisfied, contact our support team for a hassle-free return.',
              },
              {
                q: 'How long does shipping take?',
                a: 'Orders typically ship within 2-3 business days. Delivery takes 5-10 business days within the US and 10-21 days internationally.',
              },
              {
                q: 'Do you offer gift sets?',
                a: 'Yes! We offer beautifully curated gift sets perfect for any occasion. Visit our shop or contact us for custom gift options.',
              },
              {
                q: 'Are your fragrances cruelty-free?',
                a: 'Absolutely. All LUXE SCENT fragrances are crafted with ethically sourced ingredients. We do not test on animals.',
              },
              {
                q: 'Can I customize a fragrance?',
                a: 'We offer personalized fragrance consultations. ContactsUAI our team to discuss custom scent creation.',
              },
              {
                q: 'What is your warranty?',
                a: 'All our fragrances come with a satisfaction guarantee. If there are any issues with your bottle, we\'ll replace it free of charge.',
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="group bg-luxe-black rounded-sm p-6 cursor-pointer border border-luxe-gold/20 hover:border-luxe-gold transition"
              >
                <summary className="flex items-center justify-between font-serif text-lg font-bold text-white group-hover:text-luxe-gold transition">
                  {faq.q}
                  <span className="text-luxe-gold group-open:rotate-180 transition">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-luxe-light/70">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </main>
  );
}
