import { motion } from "motion/react";
import { Code2, Smartphone, Database, Layout, Settings, Terminal } from "lucide-react";

export const Skills = () => {
  const skillGroups = [
    {
      category: "Frontend",
      icon: Layout,
      items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Next.js"],
      color: "text-accent"
    },
    {
      category: "Backend",
      icon: Terminal,
      items: ["Node.js"],
      color: "text-accent-secondary"
    },
    {
      category: "Mobile",
      icon: Smartphone,
      items: ["React Native", "App Store Publishing", "Google Play Publishing"],
      color: "text-highlight"
    },
    {
      category: "Database",
      icon: Database,
      items: ["MySQL", "PostgreSQL", "Firebase"],
      color: "text-accent"
    },
    {
      category: "Tools",
      icon: Settings,
      items: ["Git", "Figma", "Docker", "Vercel", "AWS"],
      color: "text-accent-secondary"
    },
    {
      category: "UI/UX",
      icon: Code2,
      items: ["Prototyping", "Wireframing", "User Research", "Visual Design"],
      color: "text-highlight"
    }
  ];

  return (
    <section id="skills" className="py-24 bg-secondary/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Le mie <span className="gradient-text">Competenze</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary text-lg max-w-2xl mx-auto"
          >
            Uno stack tecnologico moderno per garantire performance, scalabilità e design di alta qualità.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-card border border-white/5 glow-card transition-all"
            >
              <div className={`flex items-center gap-4 mb-6 ${group.color}`}>
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <group.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">{group.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-text-secondary hover:text-white hover:bg-white/10 transition-all cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
