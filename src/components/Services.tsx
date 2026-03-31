import { motion } from "motion/react";
import { Globe, Smartphone, ShoppingCart, Layout, Settings, MessageSquare } from "lucide-react";

export const Services = () => {
  const services = [
    {
      title: "Siti Web",
      description: "Siti moderni, responsive e ottimizzati per valorizzare il brand e migliorare la presenza online.",
      icon: Globe,
      color: "text-accent"
    },
    {
      title: "E-commerce",
      description: "Negozi online intuitivi, veloci e progettati per offrire un’esperienza di acquisto efficace.",
      icon: ShoppingCart,
      color: "text-accent-secondary"
    },
    {
      title: "App Mobile",
      description: "App cross-platform per iOS e Android con interfacce moderne e funzionalità personalizzate.",
      icon: Smartphone,
      color: "text-highlight"
    },
    {
      title: "Restyling e Ottimizzazione",
      description: "Miglioramento di siti esistenti in termini di design, performance, usabilità e conversione.",
      icon: Layout,
      color: "text-accent"
    },
    {
      title: "Supporto e Manutenzione",
      description: "Assistenza tecnica, aggiornamenti e supporto continuo per progetti digitali affidabili nel tempo.",
      icon: Settings,
      color: "text-accent-secondary"
    },
    {
      title: "Consulenza Digitale",
      description: "Consulenza strategica per definire la migliore presenza online e raggiungere i tuoi obiettivi.",
      icon: MessageSquare,
      color: "text-highlight"
    }
  ];

  return (
    <section id="services" className="py-24 bg-secondary/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Servizi <span className="gradient-text">Professionali</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary text-lg max-w-2xl mx-auto"
          >
            Soluzioni digitali su misura per far crescere il tuo business e migliorare la tua presenza online.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-card border border-white/5 glow-card transition-all"
            >
              <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${service.color}`}>
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-text-secondary leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
