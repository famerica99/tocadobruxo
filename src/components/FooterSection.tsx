import { motion } from "framer-motion";

const FooterSection = () => (
  <footer className="relative py-16 px-4 border-t border-border">
    <motion.div
      className="container text-center"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <p className="font-display text-lg sm:text-xl text-primary glow-green">
        A Toca do Bruxo é mais que um ponto.
      </p>
      <p className="font-body text-muted-foreground text-lg mt-2">
        É onde a noite ganha sabor.
      </p>
      <div className="mt-8 text-xs text-muted-foreground font-body">
        © 2026 Toca do Bruxo. Todos os direitos reservados.
      </div>
    </motion.div>
  </footer>
);

export default FooterSection;
