import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export const About = () => {
  const values = [
    "Professionalità",
    "Innovazione",
    "Affidabilità",
    "Esperienza Utente",
    "Soluzioni su misura"
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Esperienza e <span className="gradient-text">Innovazione</span> al tuo servizio
            </h2>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              Sono uno sviluppatore web e mobile specializzato nella realizzazione di siti web, e-commerce e applicazioni mobile cross-platform. Progetto soluzioni digitali moderne, performanti e curate nei dettagli, con particolare attenzione all’esperienza utente, all’estetica e agli obiettivi del cliente.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value, index) => (
                <motion.div 
                  key={value}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 text-white font-medium"
                >
                  <CheckCircle2 className="text-accent w-5 h-5" />
                  {value}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 relative z-10">
              <img 
                src="https://images.pexels.com/photos/9474020/pexels-photo-9474020.jpeg" 
                alt="Developer Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-highlight/20 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/5 rounded-3xl -rotate-3" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
