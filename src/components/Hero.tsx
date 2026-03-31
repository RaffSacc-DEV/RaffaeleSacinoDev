import { motion, useScroll, useTransform } from "motion/react";
import { Smartphone, Globe, ArrowRight } from "lucide-react";

// --- Hero Component ---
export const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-highlight/20 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-1 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-accent-secondary text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-secondary"></span>
            </span>
            Disponibile per nuovi progetti
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
            Sviluppo <span className="gradient-text">Siti Web</span> e <span className="gradient-text">App Mobile</span> <br></br>dal design moderno
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-xl leading-relaxed">
            Creo esperienze digitali veloci, professionali e ad alto impatto visivo per aziende, professionisti e attività locali.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="px-8 py-4 bg-accent hover:bg-accent/80 text-white rounded-full font-bold transition-all glow-accent flex items-center gap-2">
              Richiedi un preventivo <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#portfolio" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold transition-all">
              Guarda i miei progetti
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
