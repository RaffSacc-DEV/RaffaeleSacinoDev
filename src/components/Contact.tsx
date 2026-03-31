import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import emailjs from '@emailjs/browser';
import { Mail, Phone, MessageSquare, Send, ArrowRight } from "lucide-react";

export const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await emailjs.send(
        'service_c563bmg',
        'template_a3j4ukz',
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        '_Oqnr1CQkvUiKqOAw'
      );

      setStatus('Richiesta inviata con successo! Ti ricontatteremo a breve.');
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    } catch (error) {
      console.error('Errore invio email:', error);
      setStatus("Errore durante l'invio del messaggio.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Parliamo del tuo <span className="gradient-text">Progetto</span>
            </h2>
            <p className="text-lg text-text-secondary mb-10 leading-relaxed">
              Hai un’idea da sviluppare o vuoi migliorare la tua presenza online? Contattami per una consulenza o un preventivo personalizzato.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-6 p-6 rounded-3xl bg-card border border-white/5 glow-card">
                <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-text-secondary mb-1">Email</div>
                  <div className="text-lg font-bold">raffaelesacino26@gmail.com</div>
                </div>
              </div>

              <div className="flex items-center gap-6 p-6 rounded-3xl bg-card border border-white/5 glow-card">
                <div className="w-12 h-12 rounded-2xl bg-accent-secondary/20 flex items-center justify-center text-accent-secondary">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-text-secondary mb-1">WhatsApp</div>
                  <div className="text-lg font-bold">+39 3760537130</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 md:p-12 rounded-3xl bg-card border border-white/5 glow-card"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold uppercase text-text-secondary mb-2 tracking-widest">Nome</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:border-accent focus:outline-hidden transition-all"
                  placeholder="Il tuo nome"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold uppercase text-text-secondary mb-2 tracking-widest">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:border-accent focus:outline-hidden transition-all"
                  placeholder="La tua email"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold uppercase text-text-secondary mb-2 tracking-widest">Messaggio</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:border-accent focus:outline-hidden transition-all resize-none"
                  placeholder="Come posso aiutarti?"
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 bg-accent hover:bg-accent/80 text-white rounded-2xl font-bold transition-all glow-accent flex items-center justify-center gap-2"
              >
                <Send size={24} />
                <span>{loading ? 'Invio in corso...' : 'Invia Richiesta'}</span>
              </button>
              {status && (
                  <p className="text-center text-sm mt-4 text-white">
                    {status}
                  </p>
                )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
