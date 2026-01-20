import { motion } from 'framer-motion';
import { Star } from '@phosphor-icons/react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    text: "Chaskis a transformé notre présence en ligne. Leur équipe est professionnelle, créative et toujours à l'écoute. Notre nouveau site a augmenté nos ventes de 150%.",
    author: 'Marie Dupont',
    role: 'CEO, ModeSwiss',
    color: 'var(--gradient-primary)',
  },
  {
    id: 2,
    text: "Une collaboration exceptionnelle du début à la fin. L'application mobile développée par Chaskis a dépassé toutes nos attentes en termes de qualité et de délais.",
    author: 'Thomas Müller',
    role: 'Fondateur, FitApp',
    color: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
  },
  {
    id: 3,
    text: "Le meilleur investissement pour notre entreprise. L'équipe Chaskis comprend vraiment les enjeux business et propose des solutions innovantes et efficaces.",
    author: 'Sophie Martin',
    role: 'Directrice Marketing, TechCorp',
    color: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const Testimonials = () => {
  return (
    <section className="section section-dark testimonials-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Témoignages</span>
          <h2 className="section-title">Ce que nos clients disent</h2>
          <p className="section-description">
            La satisfaction de nos clients est notre priorité. Découvrez leurs retours d'expérience.
          </p>
        </motion.div>

        <motion.div
          className="testimonials-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              className="testimonial-card"
              key={testimonial.id}
              variants={itemVariants}
            >
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} weight="fill" />
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <div
                  className="testimonial-avatar"
                  style={{ background: testimonial.color }}
                ></div>
                <div>
                  <div className="testimonial-name">{testimonial.author}</div>
                  <div className="testimonial-role">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
