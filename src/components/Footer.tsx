import { motion } from "motion/react";
import { Code2, Github, Linkedin, Instagram, Mail, Phone, MessageSquare } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Home", href: "#home" },
    { name: "Chi sono", href: "#about" },
    { name: "Servizi", href: "#services" },
    { name: "Progetti", href: "#portfolio" },
    { name: "Competenze", href: "#skills" },
    { name: "Contatti", href: "#contact" },
  ];

  const social = [
    { icon: Github, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Instagram, href: "#" },
  ];

  return (
    <footer className="py-16 bg-secondary relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="text-2xl font-bold font-display tracking-tighter flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center glow-accent">
                <Code2 className="text-white w-5 h-5" />
              </div>
              <span className="gradient-text">Raffaele Sacino</span>
            </a>
            <p className="text-text-secondary leading-relaxed mb-8">
              Sviluppo web e mobile dal design moderno. Creo esperienze digitali veloci, professionali e ad alto impatto visivo.
            </p>
            <div className="flex gap-4">
              {social.map((item, index) => (
                <a 
                  key={index} 
                  href={item.href} 
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-text-secondary hover:text-white hover:bg-white/10 transition-all"
                >
                  <item.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Link Rapidi</h4>
            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-text-secondary hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contatti</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-text-secondary">
                <Mail className="w-5 h-5 text-accent" />
                raffaelesacino26@gmail.com
              </li>
              <li className="flex items-center gap-3 text-text-secondary">
                <Phone className="w-5 h-5 text-accent-secondary" />
                +39 3760537130
              </li>
              <li className="flex items-center gap-3 text-text-secondary">
                <MessageSquare className="w-5 h-5 text-highlight" />
                WhatsApp: +39 3760537130
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-secondary">
          <p>© {currentYear} raffaelesacino. Tutti i diritti riservati.</p>
          {/*<div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>*/}
        </div>
      </div>
    </footer>
  );
};
