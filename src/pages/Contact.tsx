import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faLocationDot, faClock, faGift } from '@fortawesome/free-solid-svg-icons';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';

const Contact = () => {
  return (
    <main className="pt-20">
      <section className="section-padding purple-gradient text-center">
        <SectionHeading title="Contact Us" subtitle="Get in touch with us for all your construction needs." light />
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto">
          {/* Free Quotation Card */}
          <AnimatedSection>
            <div className="bg-primary/5 border-l-4 border-primary rounded-xl p-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center shrink-0">
                  <FontAwesomeIcon icon={faGift} className="text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-primary text-xl mb-2">Want a FREE Quotation?</h3>
                  <p className="text-muted-foreground font-body leading-relaxed mb-3">
                    We'd love to hear about your project! Drop us an email with your requirements, and we'll get back to you with a detailed quotation tailored to your needs. No obligations, completely free!
                  </p>
                  <a href="mailto:anaadhiconstruuction95@gmail.com" className="inline-flex items-center gap-2 text-primary font-body font-semibold hover:underline">
                    <FontAwesomeIcon icon={faEnvelope} />
                    anaadhiconstruuction95@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Intro text */}
          <AnimatedSection delay={0.1}>
            <p className="text-muted-foreground font-body text-center mb-10 leading-relaxed">
              We're here to help! Reach out to us through any of the following channels, and our team will respond to your inquiry as soon as possible.
            </p>
          </AnimatedSection>

          {/* Contact Details */}
          <div className="space-y-8 mb-12">
            {[
              { icon: faPhone, label: 'Phone', value: '+91 705 709 9595', href: 'tel:+917057099595' },
              { icon: faEnvelope, label: 'Email', value: 'anaadhiconstruuction95@gmail.com', href: 'mailto:anaadhiconstruuction95@gmail.com' },
              { icon: faLocationDot, label: 'Address', value: 'Maharashtra, India', href: undefined },
              { icon: faInstagram, label: 'Instagram', value: '@_anaadhi_construuction_', href: 'https://www.instagram.com/_anaadhi_construuction_' },
            ].map((c, i) => (
              <AnimatedSection key={c.label} delay={0.1 + i * 0.08}>
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <FontAwesomeIcon icon={c.icon} className="text-primary text-lg" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-primary text-lg">{c.label}</h4>
                    {c.href ? (
                      <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-foreground font-body hover:text-primary transition-colors">
                        {c.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-body">{c.value}</p>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Business Hours */}
          <AnimatedSection delay={0.4}>
            <div className="bg-primary/5 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-5">
                <FontAwesomeIcon icon={faClock} className="text-primary text-xl" />
                <h3 className="font-heading font-bold text-primary text-xl">Business Hours</h3>
              </div>
              <div className="space-y-3 font-body">
                {[
                  { day: 'Monday:', time: '9:00 AM - 9:00 PM' },
                  { day: 'Tuesday:', time: '9:00 AM - 9:00 PM' },
                  { day: 'Wednesday:', time: '9:00 AM - 9:00 PM' },
                  { day: 'Thursday:', time: '9:00 AM - 9:00 PM' },
                  { day: 'Friday:', time: '9:00 AM - 9:00 PM' },
                  { day: 'Saturday:', time: '9:00 AM - 9:00 PM' },
                  { day: 'Sunday:', time: '9:00 AM - 9:00 PM' },
                ].map((h) => (
                  <div key={h.day} className="flex items-center justify-between">
                    <span className="text-foreground">{h.day}</span>
                    <span className="font-medium text-foreground">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Visit Us - Google Maps */}
      <section className="section-padding bg-muted/50">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <FontAwesomeIcon icon={faLocationDot} className="text-primary text-2xl" />
              <h2 className="font-heading font-bold text-primary text-3xl">Visit Us</h2>
            </div>
            <p className="text-muted-foreground font-body mb-8">We welcome you to visit our facility and discuss your requirements in person</p>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.2!2d73.85!3d18.51!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMwJzM2LjAiTiA3M8KwNTEnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ANAADHI Construction Location"
              />
            </div>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
};

export default Contact;
