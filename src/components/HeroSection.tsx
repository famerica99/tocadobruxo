import { motion } from "framer-motion";

const Particle = ({ delay, x, size }: { delay: number; x: string; size: number }) => (
  <motion.div
    className="absolute rounded-full bg-neon-green"
    style={{ left: x, width: size, height: size, bottom: "10%" }}
    animate={{ y: [0, -300, -600], opacity: [0, 0.8, 0], scale: [0.5, 1, 0.3] }}
    transition={{ duration: 4, delay, repeat: Infinity, ease: "easeOut" }}
  />
);

const SmokeOrb = ({ delay, x, color }: { delay: number; x: string; color: string }) => (
  <motion.div
    className="absolute rounded-full blur-3xl"
    style={{ left: x, bottom: "0%", width: 200, height: 200, background: color }}
    animate={{ y: [0, -120], opacity: [0.2, 0], scale: [1, 1.8] }}
    transition={{ duration: 5, delay, repeat: Infinity, ease: "easeOut" }}
  />
);

const HeroSection = () => {
  const whatsappUrl = "https://wa.me/5589999263471?text=Salve!%20Quero%20fazer%20um%20pedido%20na%20Toca%20do%20Bruxo%20🍹";

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-mystic-dark to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(270_80%_50%_/_0.15)_0%,_transparent_70%)]" />
      
      {/* Particles */}
      {[
        { delay: 0, x: "20%", size: 3 }, { delay: 0.5, x: "40%", size: 2 },
        { delay: 1, x: "60%", size: 4 }, { delay: 1.5, x: "80%", size: 2 },
        { delay: 2, x: "30%", size: 3 }, { delay: 2.5, x: "70%", size: 3 },
        { delay: 0.8, x: "50%", size: 2 }, { delay: 1.8, x: "15%", size: 4 },
      ].map((p, i) => <Particle key={i} {...p} />)}

      {/* Smoke */}
      <SmokeOrb delay={0} x="30%" color="hsl(270 80% 50% / 0.15)" />
      <SmokeOrb delay={2} x="60%" color="hsl(120 100% 50% / 0.08)" />
      <SmokeOrb delay={3.5} x="45%" color="hsl(270 60% 30% / 0.2)" />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.img
          src="/img/toca.png"
          alt="Toca do Bruxo"
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-contain drop-shadow-[0_0_30px_hsl(120_100%_50%_/_0.3)]"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        <h1 className="font-display text-3xl sm:text-5xl md:text-6xl tracking-wider mt-4 glow-green text-primary">
          TOCA DO BRUXO
        </h1>

        <motion.p
          className="font-body text-lg sm:text-xl md:text-2xl text-muted-foreground mt-4 max-w-lg font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          "Não são drinks. São feitiços."
        </motion.p>

        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 px-8 py-4 bg-primary text-primary-foreground font-tech font-bold text-lg rounded-lg glow-box-green animate-pulse-glow hover:scale-105 transition-transform"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          🧙‍♂️ Fazer pedido no WhatsApp
        </motion.a>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
