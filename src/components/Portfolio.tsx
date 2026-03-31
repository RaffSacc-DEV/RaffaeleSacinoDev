import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Smartphone, Globe, Layout, X } from "lucide-react";

export const Portfolio = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const projects = [
    {
      name: "App Mobile per attività commerciale",
      description:
        "Applicazione cross-platform pubblicata su App Store e Google Play per consultare menu, effettuare ordini e ricevere notifiche.",
      technologies: ["React Native", "Firebase"],
      category: "Mobile App",
      image: "/img/app.png",
      icon: Smartphone,
      type: "link",
      link: "https://apps.apple.com/it/app/demetra/id6751731838",
    },
    {
      name: "Sito Web Aziendale",
      description:
        "Sito web aziendale progettato per migliorare la presenza online e facilitare il contatto diretto con i clienti anche tramite WhatsApp.",
      technologies: ["React", "TypeScript"],
      category: "Web Site",
      image: "/img/bagi.sito.png",
      icon: Globe,
      type: "link",
      link: "https://bagimelfi.it/",
    },
    {
      name: "Piattaforma territoriale eventi",
      description:
        "Applicazione cross-platform per scoprire eventi culturali, acquistare biglietti e valorizzare il territorio.",
      technologies: ["React Native", "Backend API"],
      category: "Mobile Platform",
      image: "/img/hub.png",
      icon: Layout,
      type: "video",
      videoId: "1178785058",
    },
  ];

  const handleProjectClick = (project) => {
    if (project.type === "video") {
      setActiveVideo(project.videoId);
      return;
    }

    if (project.link) {
      window.open(project.link, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Progetti <span className="gradient-text">Realizzati</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-text-secondary text-lg"
            >
              Una selezione dei miei lavori più recenti, dallo sviluppo web alle
              applicazioni mobile.
            </motion.p>
          </div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold transition-all flex items-center gap-2"
          >
            Inizia un progetto <ExternalLink className="w-4 h-4" />
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleProjectClick(project)}
              className="group relative rounded-3xl overflow-hidden bg-card border border-white/5 glow-card cursor-pointer"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100"
                />

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                  <ExternalLink className="w-8 h-8 text-white scale-75 group-hover:scale-100 transition-transform" />
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-3">
                  <project.icon className="w-4 h-4" />
                  {project.category}
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">
                  {project.name}
                </h3>

                <p className="text-text-secondary mb-6 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="relative w-full max-w-xs">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-accent transition-colors"
              aria-label="Chiudi video"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl aspect-[9/16] bg-black">
              <iframe
                src={`https://player.vimeo.com/video/${activeVideo}?autoplay=1`}
                title="Video progetto"
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};