import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Users, Target, Heart, Lightbulb } from '@phosphor-icons/react';
import CTA from '../components/sections/CTA';
import './About.css';

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'Nous visons l\'excellence dans chaque projet, en portant une attention méticuleuse aux détails.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Nous travaillons en étroite collaboration avec nos clients pour garantir leur satisfaction.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Nous restons à la pointe des technologies pour offrir des solutions modernes et performantes.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Notre passion pour le digital nous pousse à créer des expériences mémorables.',
  },
];

const stats = [
  { value: '150+', label: 'Projets livrés' },
  { value: '98%', label: 'Clients satisfaits' },
  { value: '10+', label: 'Années d\'expérience' },
  { value: '15', label: 'Experts passionnés' },
];

const teamMembers = [
  { name: 'Alexandre Martin', role: 'CEO & Fondateur', color: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' },
  { name: 'Sophie Dubois', role: 'Directrice Créative', color: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)' },
  { name: 'Thomas Müller', role: 'Lead Developer', color: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)' },
  { name: 'Marie Laurent', role: 'UX Designer', color: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)' },
];

const About = () => {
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
            À propos
          </motion.span>
          <motion.h1
            className="page-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Notre histoire
          </motion.h1>
          <motion.p
            className="page-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Découvrez l'équipe passionnée derrière Chaskis et notre vision du digital.
          </motion.p>
          <motion.nav
            className="breadcrumbs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to="/">Accueil</Link>
            <span>/</span>
            <span className="current">À propos</span>
          </motion.nav>
        </div>
      </header>

      {/* Story Section */}
      <section className="section">
        <div className="container">
          <div className="about-story-grid">
            <motion.div
              className="about-story-image"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="about-story-visual">
                <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="rgba(99, 102, 241, 0.5)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
            </motion.div>

            <motion.div
              className="about-story-content"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2>Une agence née de la passion</h2>
              <p>
                Fondée en 2014 à Genève, Chaskis est née de la volonté de créer une agence digitale
                différente. Une agence où la créativité, l'innovation et la qualité suisse se
                rencontrent pour offrir des expériences digitales exceptionnelles.
              </p>
              <p>
                Notre nom, "Chaskis", fait référence aux messagers incas qui parcouraient des
                milliers de kilomètres pour transmettre des informations importantes. Comme eux,
                nous nous engageons à porter votre message avec efficacité et précision dans
                l'univers digital.
              </p>
              <p>
                Aujourd'hui, notre équipe de 15 experts passionnés accompagne des entreprises de
                toutes tailles, des startups aux grandes entreprises, dans leur transformation
                digitale.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section section-dark">
        <div className="container">
          <motion.div
            className="about-stats-grid"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <div className="about-stat" key={index}>
                <div className="about-stat-value">{stat.value}</div>
                <div className="about-stat-label">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Nos valeurs</span>
            <h2 className="section-title">Ce qui nous anime</h2>
            <p className="section-description">
              Nos valeurs guident chacune de nos actions et définissent notre façon de travailler.
            </p>
          </motion.div>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                className="value-card"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="value-icon">
                  <value.icon size={32} />
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section section-dark">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Notre équipe</span>
            <h2 className="section-title">Les talents derrière Chaskis</h2>
            <p className="section-description">
              Une équipe pluridisciplinaire qui combine créativité et expertise technique.
            </p>
          </motion.div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <motion.div
                className="team-card"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="team-avatar" style={{ background: member.color }}></div>
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Rejoignez l'aventure"
        description="Vous partagez nos valeurs et souhaitez rejoindre notre équipe ? Contactez-nous !"
        buttonText="Nous contacter"
      />
    </>
  );
};

export default About;
