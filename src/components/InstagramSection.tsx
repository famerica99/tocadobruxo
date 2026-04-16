import { motion } from "framer-motion";

const InstagramSection = () => (
  <section className="relative py-16 px-4">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(270_80%_50%_/_0.1)_0%,_transparent_60%)]" />
    <motion.div
      className="container relative z-10 text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2 className="font-display text-2xl sm:text-3xl text-primary glow-green">📸 Siga a Toca</h2>
      <p className="text-muted-foreground font-body text-lg mt-3">
        Acompanhe a resenha e os bastidores
      </p>
      <motion.a
        href="https://www.instagram.com/tocadobruxoofc/?utm_source=ig_web_button_share_sheet"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-6 px-8 py-3 border-2 border-accent text-accent font-tech font-bold rounded-lg hover:bg-accent hover:text-primary-foreground transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Seguir no Instagram
      </motion.a>
    </motion.div>
  </section>
);

export default InstagramSection;
