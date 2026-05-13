import { motion } from "motion/react";
import { useState, useRef, useEffect } from "react";
import { 
  GraduationCap, 
  MapPin, 
  Languages, 
  Briefcase,
  Globe2, 
  Users, 
  Settings, 
  Target, 
  BarChart,
  Phone,
  MessageCircle,
  ExternalLink,
  Code,
  Bot,
  Layout,
  Workflow,
  Calendar
} from "lucide-react";

const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12">
    <h2 className="text-2xl md:text-3xl font-bold mb-3 text-slate-900">{title}</h2>
    {subtitle && <p className="text-slate-500 text-base md:text-lg max-w-2xl leading-relaxed">{subtitle}</p>}
  </div>
);

const ClosingMessage = () => {
  const [displayedContent, setDisplayedContent] = useState("");
  const [startTyping, setStartTyping] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);
  
  const content = `Today, I’m still working with the agency that gave me my first real opportunity in the digital marketing industry.

Over the past years, I’ve grown inside an incredible environment surrounded by talented people, real projects, challenges, campaigns, strategies and constant learning.
It wasn’t just a workplace.
It was the place where I transformed from someone curious about the digital world into someone capable of building, managing and scaling real digital systems.

And for that, I will always be grateful.

But growth also means knowing when it’s time to step outside the environment where everything started.

Not because something is missing.
Not because the experience was bad.
But because I believe new environments create new versions of ourselves.

Today, I’m looking for bigger challenges, stronger experiences, different perspectives and opportunities that push me beyond my current limits.

I want to discover how other teams think.
How other systems operate.
How bigger structures scale.
How ambitious ideas are transformed into impactful digital experiences.

I’m not searching for “just another job”.

I’m searching for the next level of my journey.

A place where I can contribute with everything I’ve learned so far:
marketing, systems thinking, media buying, funnels, automation, operations and digital strategy…

…while continuing to evolve into something even greater.`;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartTyping(true);
        }
      },
      { threshold: 0.2 }
    );
    if (textRef.current) {
      observer.observe(textRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (startTyping) {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedContent(content.slice(0, i));
        i += 2; // Speed up typing for smoother read
        if (i > content.length) {
          setDisplayedContent(content);
          clearInterval(interval);
        }
      }, 15);
      return () => clearInterval(interval);
    }
  }, [startTyping]);

  return (
    <section className="pt-20">
      <SectionTitle 
        title="Looking Beyond The First Chapter" 
      />
      <div ref={textRef} className="max-w-3xl min-h-[300px]">
         <p className="whitespace-pre-wrap text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
           {displayedContent}
           {displayedContent.length < content.length && (
             <span className="animate-pulse inline-block w-2 h-5 bg-blue-600 ml-1 align-middle"></span>
           )}
         </p>
         
         {displayedContent.length === content.length && (
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-16 text-2xl md:text-4xl font-bold text-slate-900 leading-tight tracking-tight italic"
            >
              “Every experience built the foundation.<br />
              <span className="text-blue-600 not-italic">Now I’m looking for the environment that will shape the next version of me.</span>”
            </motion.h3>
         )}
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div dir="ltr" className="min-h-screen bg-white text-slate-600 selection:bg-blue-100 selection:text-blue-900">
      
      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center font-bold text-white text-sm">
              A
            </div>
            <span className="font-semibold text-slate-900">Abdallah Chaabane</span>
          </div>
          <div className="hidden sm:flex gap-6 text-sm font-medium">
            <a href="#parcours" className="hover:text-slate-900 transition-colors">Parcours</a>
            <a href="#projets" className="hover:text-slate-900 transition-colors">Projets</a>
            <a href="#outils" className="hover:text-slate-900 transition-colors">Outils</a>
          </div>
          <a 
            href="mailto:abdallahchaabane50@gmail.com" 
            className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-2"
          >
            Contact
          </a>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-20 pb-32 space-y-32">
        
        {/* HERO EFFECTS */}
        <div className="absolute top-0 left-0 right-0 h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white -z-10 pointer-events-none"></div>
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[100px] opacity-50 -z-10 pointer-events-none"></div>

        {/* HERO SECTION */}
        <section className="pt-10 md:pt-20 relative">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col-reverse md:flex-row gap-12 items-center md:items-start justify-between">
              
              <motion.div 
                className="flex-1 max-w-3xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, staggerChildren: 0.1 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/80 border border-slate-200 text-sm font-medium text-slate-600 mb-8">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  Ouvert aux nouvelles opportunités
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-[1.1] tracking-tighter">
                  Achat média, conception de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-slate-900">funnels</span> & automatisation.
                </h1>
                
                <p className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed mb-10">
                  Profil hybride spécialisé dans la mise en place d'écosystèmes marketing digitaux. 
                  De l'acquisition de trafic à la structuration technique des parcours clients, j'accompagne 
                  les entreprises dans leur croissance en ligne.
                </p>

                <div className="flex flex-wrap gap-4 items-center">
                  <a href="mailto:abdallahchaabane50@gmail.com" className="px-6 py-3.5 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 transition-all active:scale-95">
                    Me contacter
                  </a>
                  <a href="#parcours" className="px-6 py-3.5 bg-white text-slate-700 border border-slate-200 rounded-xl font-medium hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95 group">
                    <span className="flex items-center gap-2">
                       Voir mon parcours
                       <motion.span className="text-slate-400 group-hover:text-slate-700" animate={{ y: [0, 2, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>↓</motion.span>
                    </span>
                  </a>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="relative shrink-0"
              >
                <div className="absolute inset-0 bg-blue-100 rounded-full blur-2xl transform scale-110 opacity-50"></div>
                
                {/* Spontaneous message */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute -top-6 -right-12 md:-right-20 bg-white border border-slate-200 shadow-xl px-4 py-2 rounded-2xl rounded-bl-none z-20 max-w-[180px]"
                >
                  <p className="text-xs md:text-sm font-medium text-slate-800 leading-tight">
                    Oui je sais, j'ai l'air très jeune, mais je ne le suis pas 😁
                  </p>
                </motion.div>

                <div className="w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-white shadow-xl overflow-hidden relative z-10">
                   {/* Local image referenced from public folder */}
                   <img src="/profile.jpg" alt="Abdallah Chaabane" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </div>

            {/* KPI Ticker */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 border-t border-slate-100"
            >
              {[
                { value: "$80K+", label: "Budget publicitaire géré" },
                { value: "20+", label: "Sites web développés" },
                { value: "60+", label: "Pages et marques administrées" }
              ].map((kpi, i) => (
                <div key={i} className="group cursor-default">
                  <div className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {kpi.value}
                  </div>
                  <div className="text-sm font-medium text-slate-500">{kpi.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* PROFIL & INFOS */}
        <section>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6 flex flex-col items-start gap-4">
              <div className="p-3 bg-slate-100 text-slate-600 rounded-lg"><Calendar size={24} /></div>
              <div>
                <div className="text-sm font-medium text-slate-400 mb-1">Date de naissance</div>
                <div className="font-semibold text-slate-900">10 Juin 2005</div>
              </div>
            </div>
            <div className="card p-6 flex flex-col items-start gap-4">
              <div className="p-3 bg-slate-100 text-slate-600 rounded-lg"><MapPin size={24} /></div>
              <div>
                <div className="text-sm font-medium text-slate-400 mb-1">Localisation</div>
                <div className="font-semibold text-slate-900">Blida, Algérie</div>
              </div>
            </div>
            <div className="card p-6 flex flex-col items-start gap-4">
              <div className="p-3 bg-slate-100 text-slate-600 rounded-lg"><GraduationCap size={24} /></div>
              <div>
                <div className="text-sm font-medium text-slate-400 mb-1">Formation (2023 - 2026)</div>
                <div className="font-semibold text-slate-900">Licence en Électronique</div>
                <div className="text-sm mt-1">Université Saad Dahlab</div>
              </div>
            </div>
            <div className="card p-6 flex flex-col items-start gap-4">
              <div className="p-3 bg-slate-100 text-slate-600 rounded-lg"><Languages size={24} /></div>
              <div>
                <div className="text-sm font-medium text-slate-400 mb-1">Langues</div>
                <div className="font-semibold text-slate-900">Arabe (Natif)</div>
                <div className="font-semibold text-slate-900">Anglais (B1)</div>
              </div>
            </div>
          </div>
        </section>

        {/* PARCOURS PROFESSIONNEL */}
        <section id="parcours">
          <SectionTitle 
            title="Parcours Professionnel" 
            subtitle="Vue d'ensemble de mes expériences, de l'affiliation à la stratégie marketing en agence."
          />
          
          <div className="relative border-l border-slate-200 pl-8 space-y-12">
            
            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-white border-4 border-slate-300"></div>
              <div className="text-sm font-medium text-slate-400 mb-2">2021 — 2022</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">E-commerce & Affiliation</h3>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Gestion de commerce en ligne et affiliation durant plus d'un an, suivi d'un an et demi dédié à la confirmation de commandes. Cette période a fondé ma compréhension du parcours client et de la conversion e-commerce.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-white border-4 border-slate-300"></div>
              <div className="text-sm font-medium text-slate-400 mb-2">2022</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Sélection chez Safirclick (Groupe Mazaya)</h3>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Invité pour un entretien au sein de Safirclick, l'une des plateformes d'affiliation majeures en Algérie, au titre de jeune marketeur performant ayant généré des bénéfices constants.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-white border-4 border-slate-300"></div>
              <div className="text-sm font-medium text-slate-400 mb-2">Juin 2024 — Présent</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Agence de Marketing Digital</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Développement et conduite des stratégies d'acquisition. Couverture d'un large spectre d'activités techniques et marketing :
              </p>
              <div className="flex flex-wrap gap-2 text-sm">
                {['Media Buying', 'Funnels de capture de leads', 'Gestion des clients', 'Stratégies digitales', 'Design (Photoshop)'].map((tag, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-md font-medium border border-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* PROJETS & CAMPAGNES */}
        <section id="projets">
          <SectionTitle 
            title="Campagnes & Marques accompagnées" 
            subtitle="Aperçu des différents projets, marques, entreprises et applications sur lesquels j'ai travaillé."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { name: "Wayso", detail: "Agence de marketing" },
              { name: "BookinGO", detail: "Application Vente & Hôtel" },
              { name: "WiwGo", detail: "Portail d'offres de voyage" },
              { name: "DUkan", detail: "Plateforme e-commerce" },
              { name: "Revizi", detail: "Projet éducatif IA" },
              { name: "Entreprise de Livraison", detail: "Campagnes & Automatisation" }
            ].map((brand, i) => (
              <div key={i} className="card p-6 flex flex-col justify-center min-h-[120px]">
                <h4 className="font-semibold text-slate-900 mb-1">{brand.name}</h4>
                <span className="text-sm text-slate-500">{brand.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* WEBSITES */}
        <section>
          <SectionTitle 
            title="Créations Web" 
            subtitle="Sélection de sites web conçus pour des clients."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Graini Bio", url: "https://grainibio.com/" },
              { name: "Yazro Bio", url: "https://yazrobio.com/" },
              { name: "BZ Electric", url: "https://bz-electric.com/" },
              { name: "Allia", url: "https://allia.instawp.site/" },
              { name: "Unicart Markets", url: "https://unicart.markets/" }
            ].map((site, i) => (
              <a href={site.url} target="_blank" rel="noreferrer" key={i} className="card p-5 flex items-center justify-between group hover:border-blue-300">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 rounded-md group-hover:bg-blue-50 transition-colors">
                    <Globe2 size={18} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <span className="font-medium text-slate-900">{site.name}</span>
                </div>
                <ExternalLink size={16} className="text-slate-300 group-hover:text-blue-600" />
              </a>
            ))}
          </div>
        </section>

        {/* COMMUNITY MANAGEMENT */}
        <section>
          <SectionTitle 
            title="Community Management" 
            subtitle="Plus de 60 pages administrées (e-commerce, services, marques). Voici quelques exemples phares."
          />
          <div className="grid md:grid-cols-2 gap-4">
             {[
                { name: "Mawaid Dz", desc: "Événement majeur réunissant les stars de Spacetoon en Algérie.", url: "https://www.facebook.com/MawaidDZ/" },
                { name: "BookinGO", desc: "Service de réservation de vols et d'hôtels.", url: "https://www.facebook.com/bookingo.app.off" },
                { name: "VMS Blida Guerouaou", desc: "Boutique officielle de vente de motos VMS.", url: "https://www.facebook.com/VMS.Blida.Guerouaou" },
                { name: "Ecole Fanon Blida", desc: "Institut éducatif (écoles Fanon).", url: "https://www.facebook.com/EcoleFanonBlida/" }
             ].map((cm, i) => (
               <div key={i} className="card p-6 flex items-start gap-4">
                 <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                   <Users size={20} className="text-slate-500" />
                 </div>
                 <div>
                   <a href={cm.url} target="_blank" rel="noreferrer" className="font-semibold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-1 mb-1">
                     {cm.name} <ExternalLink size={14} />
                   </a>
                   <p className="text-sm text-slate-500 leading-relaxed">{cm.desc}</p>
                 </div>
               </div>
             ))}
          </div>
        </section>

        {/* SOLUTIONS TECHNIQUES */}
        <section>
          <SectionTitle 
            title="Solutions Techniques & Automatisation" 
            subtitle="Extensions de process au-delà du marketing classique, dédiées à la productivité."
          />
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { icon: Code, title: "Intégrations WordPress", desc: "Développement ou configuration de plugins WP pour assurer la liaison entre les systèmes logistiques (société de livraison) et un site vitrine / e-commerce." },
              { icon: Bot, title: "Intelligence Artificielle", desc: "Création et déploiement de bots IA optimisant la gestion client et la capture de leads récurrents." },
              { icon: Settings, title: "Automatisation Médias", desc: "Mise en place de solutions techniques automatisant la génération de sous-titres et de textes pour des workflows sur Premiere Pro." },
              { icon: Workflow, title: "Infrastructures Cold Email", desc: "Développement d'architectures saines dédiées aux campagnes d'e-mailing B2B et à l'automatisation marketing globale." },
              { icon: Layout, title: "Coordination d'équipe", desc: "Mise en œuvre d'environnements centralisés (Notion) afin de suivre, guider et piloter des équipes de freelances distants." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-4">
                <div className="mt-1 shrink-0"><item.icon size={20} className="text-slate-400" /></div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* COMPETENCES */}
        <section id="outils">
           <SectionTitle 
             title="Outils & Compétences" 
           />
           <div className="flex flex-wrap gap-2">
              {[
                "Meta Ads", "Media Buying", "Lead Funnels", "WordPress", 
                "GoHighLevel (CRM)", "n8n (Automatisation)", "Notion", 
                "Google Workspace (Docs, Sheets, Slides)", "Canva", 
                "CapCut", "Bases HTML/CSS", "Stratégie Marketing"
              ].map((skill, i) => (
                <div key={i} className="px-4 py-2 border border-slate-200 bg-slate-50 rounded-lg text-sm font-medium text-slate-700">
                  {skill}
                </div>
              ))}
           </div>
        </section>

      </main>

      <div className="max-w-5xl mx-auto px-6 border-t border-slate-200">
        <ClosingMessage />
      </div>

      <footer className="border-t border-slate-200 bg-slate-50 py-12 text-center mt-20">
         <div className="flex justify-center gap-4 mb-6">
           <a href="https://wa.me/213562057742" target="_blank" rel="noreferrer" title="WhatsApp" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-green-600 hover:border-green-300 transition-all">
             <MessageCircle size={18} />
           </a>
           <a href="tel:0562057742" title="Appeler" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-300 transition-all">
             <Phone size={18} />
           </a>
         </div>
         <p className="text-sm text-slate-500">
           © 2026 Abdallah Chaabane. Stratégies digitales et développement.
         </p>
      </footer>
    </div>
  );
}
