import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import './CTA.css';

const CTA = ({ title, description, buttonText, buttonLink }) => {
  return (
    <section className="cta">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {title || "Prêt à transformer votre présence digitale ?"}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {description || "Discutons de votre projet et découvrez comment nous pouvons vous aider à atteindre vos objectifs."}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link to={buttonLink || "/contact"} className="btn btn-white btn-lg">
            {buttonText || "Contactez-nous"}
            <ArrowRight className="btn-icon" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
