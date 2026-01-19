
import React from 'react';
import { Page } from '../App';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-white dark:bg-background-dark overflow-hidden min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <img
            alt="Hero Background"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYkv3Vc9RZEi2KgdJDCPBGsCSK5OouDdmgV817G6ikX48042Q1aS69J5ttl-OESq76_06G08xHjthGMMkqduy1BNFRD0PG_8TI0aOeuBOaq4mswik_2BDiVHq84fPegWPIHO8ljER_cdKcEdWRLS605tZ6lO5LIoPh2ZIfEDmLTRaVRiZedbt5oNNZTSyZgXsGpD5wSr3B1l9UhTmPVdAVuKV75t6GLPqwS4ZMfbB4NDPfUwUJiP-b-bFaHS8UjMqrvIbU-NDxbI0a"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40 dark:from-slate-950/95 dark:to-slate-900/50"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="md:w-2/3 lg:w-1/2">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/30 text-cyan-200 text-[10px] font-bold tracking-wider mb-6 backdrop-blur-sm">
              LIDERANDO EL NEURODESARROLLO
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Potenciamos el Futuro a través de la Educación
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 font-light leading-relaxed">
              Brindamos atención integral para el desarrollo cognitivo y emocional de niños y adolescentes, combinando ciencia, empatía y experiencia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('contact')}
                className="bg-secondary hover:bg-orange-600 text-white text-center px-8 py-4 rounded-xl font-bold text-base shadow-lg transition-all transform hover:-translate-y-1"
              >
                Agendar Cita
              </button>
              <button
                onClick={() => onNavigate('programs')}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-center border border-white/30 px-8 py-4 rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2 group"
              >
                Ver Programas de Formación
                <span className="material-icons-round group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-800 dark:text-white mb-4">Nuestros Servicios Principales</h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Evaluación y Diagnóstico', icon: 'psychology', color: 'bg-primary/90', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWnvfSLxmxsEniMPnJzIkiTBUTT4d8BpAJh8LdKPKPCZteSm9pz9WTXVSK-1y0UIr1brX1Ea6OIZ4JHvv2vVWcYZe1hYXbOHsL0G8je58LFQAF8gMJnpZaeGXeLFqRV70mKNkKtlN_6nNNwu5Y0blu-FpWhe9fqGi6AyT02yxsnQ39GhW9lOfeE1pMh4CYAoCf2qQzfaHzjiuE9B62wt36YZQIE0wmnFy7HB6oWa5FRMf8eKKZd_-MHQcnsnRVo45dSrKf4JLHHhTb' },
              { title: 'Terapia y Tratamiento', icon: 'favorite', color: 'bg-teal-600/90', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDK-VBa_Jy4XnZurLzo8yklH2vPXOOifuWSLnClrloBoAai3zoGkwtZS0klNiH9GhY5jiMfMgh7lEXMnsjbBvLi6hKpuGXlg8YOopUtvtuWpFvEj5c-NU3w1lAArkkx-Hvd0flmnuc52w9Tjgrs92vqzZNHzTGJ9dxPHgGSmRxUfAcs4SETYoIcMf7H0QD7FvMh0LxYZT-qM8o2hC4q7_qDgaJchFep1KDPhUmm77EiH95rAFDgG_YU8op122dUmLA5r-GIXdqXtfSn' },
              { title: 'Talleres Grupales', icon: 'groups', color: 'bg-blue-600/90', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJIa7uSsO2xEqULRWaneSTFGhvpjy5aaWOq8Ajl9m92PIrV3flOX3zPWLR3wXUekCXS12jOuzhpRmHuV2mi14dY-tTlUskTS4rYd3mccKvs4u_XZ8O6gwR6X4Sz9aUHGtzd_Jaopu_BoRYTTFMlsDhePtVNdgPtVcAD8kkXy_WPaNyjQlnRYP9QfzQQBtBPAxgV_JvNf1DC85yx9qqe-r28HIdawbifvwhnDksYvhwQPKtUnB0jy4352XAIUCLSqiesygaQcnRd72V' },
              { title: 'Formación Docente', icon: 'school', color: 'bg-orange-500/90', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbaUHMf2EyJLSEjkgJ_4Tb65OM2J_Is9R7Qjkfr9C9o1xITffaI2MZbD5_BZuaQdikXXsbcFKdWM8HaY0ZEhYjqdu9vHmdlSgwLUcPMqZujIm94t1P2YipzcbI0h94UWsapW617yYeY60sHW4WqYwVjZr4ZjEHVMJMTX60zwRLTR_MLOfrIzUBCmiokzxocii6ckkOxqn_JRKu7CmIWsJyPPgHI0Wnby08X_9ir1pI4JSNrp_vrrQeTVeHjS5pRiQ9Bwq74g1Sf4ch' }
            ].map((service, i) => (
              <div key={i} onClick={() => onNavigate('services')} className="group relative overflow-hidden rounded-2xl shadow-lg h-80 cursor-pointer">
                <img alt={service.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={service.img} />
                <div className={`absolute inset-0 ${service.color} mix-blend-multiply`}></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <div className="bg-white/20 backdrop-blur-sm w-12 h-12 rounded-lg flex items-center justify-center mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="material-icons-round text-2xl">{service.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold font-display mb-2">{service.title}</h3>
                  <div className="flex items-center text-sm font-bold text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    CONOCE MÁS <span className="material-icons-round text-sm ml-1">arrow_forward</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="bg-gray-50 dark:bg-slate-800/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-slate-800 dark:text-white mb-2">Próximos Eventos</h2>
              <p className="text-slate-500 dark:text-slate-400">Capacitaciones, webinars y actividades para la comunidad.</p>
            </div>
            <button onClick={() => onNavigate('programs')} className="text-primary font-bold hover:text-secondary transition-colors mt-4 md:mt-0 flex items-center">
              Ver calendario completo <span className="material-icons-round ml-1">arrow_right_alt</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { date: '24', month: 'Nov', type: 'Webinar Gratuito', title: 'Estrategias de Neuroeducación en el Aula', img: '/recursos/neuroeducacion-nota.jpg' },
              { date: '05', month: 'Dic', type: 'Taller Presencial', title: 'Taller de Habilidades Sociales para Niños', badge: 'CUPOS LIMITADOS', img: '/recursos/habilidades_sociale.jpg' },
              { date: '15', month: 'Ene', type: 'Diplomado', title: 'Diplomado en Problemas de Aprendizaje', img: '/recursos/problemas_de_aprendizaje.jpg' }
            ].map((event, i) => (
              <div key={i} className="bg-surface-light dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700">
                <div className="relative h-48">
                  <img alt={event.title} className="w-full h-full object-cover" src={event.img} />
                  <div className="absolute top-4 left-4 bg-white dark:bg-slate-900 rounded-lg p-2 text-center shadow-md min-w-[60px]">
                    <span className="block text-xs font-bold text-slate-400 uppercase">{event.month}</span>
                    <span className="block text-xl font-bold text-primary">{event.date}</span>
                  </div>
                  {event.badge && <div className="absolute bottom-4 right-4 bg-secondary text-white text-[10px] font-bold px-2 py-1 rounded">{event.badge}</div>}
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider mb-2 block">{event.type}</span>
                  <h3 className="text-lg font-bold font-display text-slate-800 dark:text-white mb-3">{event.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">Capacitación intensiva diseñada para profesionales y educadores.</p>
                  <button onClick={() => onNavigate('programs')} className="text-primary font-bold text-sm hover:underline">Ver detalles</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-white dark:bg-background-dark overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="material-icons-round text-6xl text-primary/20 mb-6 block">format_quote</span>
          <blockquote className="text-2xl md:text-3xl font-display font-medium text-slate-800 dark:text-slate-200 mb-8 leading-relaxed italic">
            "El avance de mi hijo ha sido notable desde que iniciamos la terapia. El equipo de profesionales demuestra no solo conocimiento, sino una calidez humana excepcional."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <img
              alt="Mariana G."
              className="w-14 h-14 rounded-full border-2 border-primary"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC6iip9LGhu4pSSw1_XIq4LAvHO_EsFi6PbyY7WAPZG2uxWVSWJHuD_B2pFBvRaFDANTjTamSQE2AGAfiQh4knnBGxkL2zApnzAUhKYpF43f_jcHKQoH2oFFjWxhbdDJ4nf5py6HiIrBW91egUblrP2ooofwsvnCQknoyE_eSPDQ-AZyDXdp-ei6dnchM3hsUci9a9ZSRQ7Ea9ZVt-LfjCWdgn3bCnbQxZ_AO5H-N_9kYXFzRuZUYyAhrmH2ZyXZ5qvMgxj4NBKSAQ"
            />
            <div className="text-left">
              <div className="font-bold text-slate-900 dark:text-white">Mariana González</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Madre de familia</div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Instituciones Aliadas</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['UNIVERSIDAD LIMA', 'CLÍNICA SANTA MARIA', 'CENTRO NEURO', 'EDITORIAL EDUCA'].map((p, i) => (
              <div key={i} className="flex items-center gap-2 text-base md:text-lg font-bold text-slate-600 dark:text-slate-400">
                <span className="material-icons-round text-xl">verified</span> {p}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
