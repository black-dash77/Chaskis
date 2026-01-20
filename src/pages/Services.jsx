import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Monitor,
  DeviceMobile,
  ShoppingCart,
  PencilSimple,
  Globe,
  Wrench,
  Check,
  ArrowRight
} from '@phosphor-icons/react';
import CTA from '../components/sections/CTA';
import './Services.css';

const services = [
  {
    number: '01',
    title: 'Création de sites web',
    description: 'Nous concevons des sites web sur mesure qui reflètent votre identité et atteignent vos objectifs business. Du site vitrine au portail complexe, nous maîtrisons toutes les technologies modernes.',
    features: ['Sites vitrines & corporate', 'Design responsive', 'Optimisation SEO', 'Performances optimales'],
    icon: Monitor,
    color: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  },
  {
    number: '02',
    title: 'Applications mobiles',
    description: "Développez votre présence mobile avec des applications performantes et intuitives. Nous créons des apps iOS et Android qui offrent une expérience utilisateur exceptionnelle.",
    features: ['Applications iOS natives', 'Applications Android', 'Apps hybrides (React Native)', 'Progressive Web Apps'],
    icon: DeviceMobile,
    color: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
  },
  {
    number: '03',
    title: 'E-commerce',
    description: "Lancez ou optimisez votre boutique en ligne avec une solution e-commerce complète. Gestion de stocks, paiements sécurisés, analytics - tout ce qu'il faut pour vendre en ligne.",
    features: ['Shopify & WooCommerce', 'Paiements sécurisés', 'Gestion des stocks', 'Analytics & reporting'],
    icon: ShoppingCart,
    color: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  },
  {
    number: '04',
    title: 'Design UI/UX',
    description: 'Créez des interfaces utilisateur qui captivent et convertissent. Notre approche centrée sur l\'utilisateur garantit une expérience fluide et mémorable.',
    features: ['Recherche utilisateur', 'Wireframes & prototypes', 'Design systems', 'Tests utilisateurs'],
    icon: PencilSimple,
    color: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
  },
  {
    number: '05',
    title: 'Stratégie digitale',
    description: 'Augmentez votre visibilité en ligne et atteignez vos objectifs business. SEO, marketing digital, réseaux sociaux - une stratégie complète pour votre croissance.',
    features: ['Référencement SEO/SEA', 'Marketing de contenu', 'Réseaux sociaux', 'Campagnes publicitaires'],
    icon: Globe,
    color: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
  },
  {
    number: '06',
    title: 'Maintenance & Support',
    description: 'Assurez la pérennité de vos projets digitaux avec notre service de maintenance. Mises à jour, sécurité, performances - nous veillons sur votre présence en ligne.',
    features: ['Mises à jour régulières', 'Sécurité & sauvegardes', 'Monitoring 24/7', 'Support technique réactif'],
    icon: Wrench,
    color: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Découverte',
    description: 'Analyse de vos besoins, objectifs et contraintes pour définir la meilleure stratégie.',
  },
  {
    number: '02',
    title: 'Conception',
    description: 'Design et architecture de la solution, validation des maquettes et prototypes.',
  },
  {
    number: '03',
    title: 'Développement',
    description: "Réalisation technique avec des points réguliers pour garantir l'alignement.",
  },
  {
    number: '04',
    title: 'Lancement',
    description: 'Mise en ligne, formation et accompagnement pour un démarrage réussi.',
  },
];

const Services = () => {
  return (
    <>
      {/* Page Header */}
      <header className="page-header">
        <div className="page-header-gradient"></div>
        <div className="container">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Nos Services
          </motion.span>
          <motion.h1
            className="page-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Des solutions digitales sur mesure
          </motion.h1>
          <motion.p
            className="page-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            De la conception à la réalisation, nous vous accompagnons dans tous vos projets digitaux avec expertise et passion.
          </motion.p>
          <motion.nav
            className="breadcrumbs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to="/">Accueil</Link>
            <span>/</span>
            <span className="current">Services</span>
          </motion.nav>
        </div>
      </header>

      {/* Services List */}
      <section className="section">
        <div className="container">
          {services.map((service, index) => (
            <motion.div
              className={`service-detail ${index % 2 === 1 ? 'reverse' : ''}`}
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="service-detail-image">
                <div className="service-detail-visual" style={{ background: service.color }}>
                  <service.icon size={120} weight="thin" />
                </div>
              </div>
              <div className="service-detail-content">
                <span className="section-label">{service.number}</span>
                <h2>{service.title}</h2>
                <p className="service-detail-description">{service.description}</p>
                <div className="service-features">
                  {service.features.map((feature, i) => (
                    <div className="service-feature" key={i}>
                      <Check size={24} weight="bold" className="service-feature-icon" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="btn btn-primary">
                  Demander un devis
                  <ArrowRight className="btn-icon" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="section section-dark">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Notre processus</span>
            <h2 className="section-title">Comment nous travaillons</h2>
            <p className="section-description">
              Une méthodologie éprouvée pour garantir le succès de vos projets digitaux.
            </p>
          </motion.div>

          <div className="process-grid">
            {processSteps.map((step, index) => (
              <motion.div
                className="process-card"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="process-number">{step.number}</div>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-description">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Prêt à démarrer votre projet ?"
        description="Contactez-nous pour discuter de vos besoins et obtenir un devis personnalisé."
        buttonText="Demander un devis gratuit"
      />
    </>
  );
};

export default Services;
