import { motion } from "framer-motion";

interface Drink {
  name: string;
  price: string;
  ingredients: string;
  description: string;
  icon: string;
}

interface Category {
  title: string;
  emoji: string;
  color: string;
  glowClass: string;
  drinks: Drink[];
}

const categories: Category[] = [
  {
    title: "MAÇÃ VERDE",
    emoji: "🍏",
    color: "text-neon-green",
    glowClass: "glow-green",
    drinks: [
      { name: "Elixir da Vida", price: "R$10", ingredients: "Maçã Verde + Slova", description: "Uma mistura tentadora. O frescor revigorante mascara o perigo.", icon: "🧪" },
      { name: "Elixir da Imortalidade", price: "R$12", ingredients: "Maçã Verde + Gin", description: "Uma fusão mística que transcende o comum. Cuidado… alguns dizem que vicia.", icon: "🧪" },
      { name: "Elixir da Vitalidade", price: "R$15", ingredients: "Maçã Verde + Smirnoff", description: "Um impulso intenso que desperta seus sentidos e acelera sua essência.", icon: "🧪" },
    ],
  },
  {
    title: "MELANCIA",
    emoji: "🍉",
    color: "text-red-400",
    glowClass: "",
    drinks: [
      { name: "Fluido de Fogo", price: "R$10", ingredients: "Melancia + Slova", description: "Doce na entrada, ardente na alma. Uma chama que cresce a cada gole.", icon: "🔥" },
      { name: "Essência da Noite", price: "R$12", ingredients: "Melancia + Gin", description: "Suave, misteriosa e profunda. Perfeita para quem domina a noite.", icon: "🌙" },
      { name: "Sangue de Dragão", price: "R$15", ingredients: "Melancia + Smirnoff", description: "Intenso, selvagem e poderoso. Uma bebida digna de criaturas lendárias.", icon: "🐉" },
    ],
  },
  {
    title: "MORANGO",
    emoji: "🍓",
    color: "text-pink-400",
    glowClass: "",
    drinks: [
      { name: "Feitiço Rosa", price: "R$10", ingredients: "Morango + Slova", description: "Doce, leve e encantador. Um feitiço que conquista sem esforço.", icon: "💗" },
      { name: "Chamado Rosa", price: "R$12", ingredients: "Morango + Gin", description: "Sedutor e marcante. Um convite irresistível para sentir mais.", icon: "🌹" },
      { name: "Magia Real", price: "R$15", ingredients: "Morango + Smirnoff", description: "Equilíbrio perfeito entre doçura e intensidade. Um clássico poderoso.", icon: "👑" },
    ],
  },
];

const DrinkCard = ({ drink, index }: { drink: Drink; index: number }) => (
  <motion.div
    className="relative p-4 rounded-lg bg-card border border-border hover:glow-box-green transition-all duration-300 group"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ scale: 1.02 }}
  >
    <div className="flex items-start justify-between gap-2">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-xl">{drink.icon}</span>
          <h4 className="font-tech font-bold text-primary text-sm sm:text-base">{drink.name}</h4>
        </div>
        <p className="text-xs text-accent mt-1 font-tech">{drink.ingredients}</p>
        <p className="text-xs sm:text-sm text-muted-foreground mt-2 font-body leading-relaxed">{drink.description}</p>
      </div>
      <span className="font-tech font-bold text-primary text-lg shrink-0">{drink.price}</span>
    </div>
  </motion.div>
);

const MenuSection = () => {
  const whatsappUrl = "https://wa.me/5589999263471?text=Salve!%20Quero%20fazer%20um%20pedido%20na%20Toca%20do%20Bruxo%20🍹";

  return (
    <section className="relative py-20 px-4" id="cardapio">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(270_80%_50%_/_0.08)_0%,_transparent_60%)]" />
      
      <div className="container relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-2xl sm:text-4xl text-primary glow-green">🔮 CARDÁPIO DE POÇÕES</h2>
          <p className="text-muted-foreground font-body text-lg mt-2">Escolha seu feitiço da noite</p>
          <p className="text-muted-foreground font-body text-sm mt-2">Todos os drinks são de 500 ml.</p>
        </motion.div>

        <div className="space-y-12">
          {categories.map((cat) => (
            <div key={cat.title}>
              <motion.h3
                className={`font-tech text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2 ${cat.color}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-2xl">{cat.emoji}</span>
                ENERGIA: {cat.title}
              </motion.h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {cat.drinks.map((drink, i) => (
                  <DrinkCard key={drink.name} drink={drink} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-5 bg-primary text-primary-foreground font-tech font-bold text-xl rounded-lg glow-box-green animate-pulse-glow"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            🍹 Pedir agora no WhatsApp
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
