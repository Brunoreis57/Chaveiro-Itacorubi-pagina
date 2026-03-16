import { motion } from "framer-motion";
import { DoorOpen, ShieldCheck, Car, Clock, CreditCard, Shield, Instagram } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.jpeg";
import whatsIcon from "@/assets/whats.png";

const WHATSAPP_URL = "https://wa.me/5548988320711";
const INSTAGRAM_URL = "https://instagram.com/chaveiroitacorubi";

const ease = [0.2, 0, 0, 1] as [number, number, number, number];

const services = [
  { icon: DoorOpen, title: "Abertura de Portas", desc: "Residencial e comercial sem danos." },
  { icon: ShieldCheck, title: "Troca de Miolo", desc: "Mais segurança para sua nova casa." },
  { icon: Car, title: "Abertura Automotiva", desc: "Especialistas em todas as marcas." },
];

const badges = [
  { icon: Clock, label: "20 min", desc: "Chegada rápida" },
  { icon: CreditCard, label: "Cartão/Pix", desc: "Facilidade" },
  { icon: Shield, label: "24h", desc: "Sempre aberto" },
];

const Index = () => {
  return (
    <div className="min-h-[100svh] bg-background text-foreground">
      {/* Hero with background */}
      <div
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-background/40" />
        <div className="relative max-w-4xl mx-auto px-6 py-12 md:py-24 flex flex-col gap-8">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center">
              <img src={logo} alt="Logo Chaveiro Itacorubi" className="h-16 w-16 rounded-full object-cover" />
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-primary">
              Chaveiro Itacorubi
            </h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Atendimento Rápido em Florianópolis
            </p>
          </motion.header>

          {/* Hero content */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease }}
            className="text-center flex flex-col items-center gap-6 max-w-lg mx-auto"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-[-0.04em] text-balance leading-[1.1]">
              Trancado para fora?{" "}
              <span className="text-primary">Resolvemos agora.</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Chaveiro emergencial 24h. Chegamos rápido e resolvemos sem danos.
            </p>
            <div className="w-full max-w-xs sm:max-w-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chamar chaveiro no WhatsApp"
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-extrabold py-3.5 px-5 rounded-xl text-base sm:text-lg animate-cta-pulse transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black/20"
              >
                <img src={whatsIcon} alt="" className="w-6 h-6 object-contain" aria-hidden="true" />
                <span className="whitespace-nowrap">Chamar chaveiro</span>
              </a>
              <span className="text-white font-extrabold tabular-nums whitespace-nowrap bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl text-sm sm:text-base text-center">
                (48) 98832-0711
              </span>
            </div>
          </motion.section>
        </div>
      </div>

      {/* Content - White background */}
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col gap-12">
          {/* Services */}
          <section className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest text-center">
              Serviços
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {services.map((s, i) => (
                <motion.a
                  key={s.title}
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.05, ease }}
                  className="rounded-xl p-5 flex flex-col gap-3 transition-colors active:bg-gray-100 bg-gray-50"
                >
                  <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center shadow-sm">
                    <s.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-base leading-tight text-gray-900">{s.title}</p>
                    <p className="text-sm text-gray-600 mt-1 leading-snug">{s.desc}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </section>

          {/* Badges */}
          <section className="flex justify-center gap-4">
            {badges.map((b) => (
              <div
                key={b.label}
                className="flex flex-col items-center gap-2 rounded-xl bg-gray-100 px-6 py-4 flex-1 max-w-[180px] text-center"
              >
                <b.icon className="w-6 h-6 text-primary" />
                <span className="font-black text-base tabular-nums text-gray-900">{b.label}</span>
                <span className="text-xs text-gray-500 leading-tight">{b.desc}</span>
              </div>
            ))}
          </section>

          {/* Footer */}
          <footer className="flex flex-col items-center gap-4 pb-6">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors"
              >
                <img src={whatsIcon} alt="" className="w-5 h-5 object-contain" aria-hidden="true" />
                <span className="font-bold tabular-nums">48 98832-0711</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span className="font-medium">@chaveiroitacorubi</span>
              </a>
            </div>
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Chaveiro Itacorubi · Florianópolis, SC
            </p>
          </footer>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95 z-50"
        aria-label="WhatsApp"
      >
        <img src={whatsIcon} alt="" className="w-8 h-8 object-contain" aria-hidden="true" />
      </a>
    </div>
  );
};

export default Index;
