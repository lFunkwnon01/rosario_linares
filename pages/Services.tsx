
import React from 'react';

const Services: React.FC = () => {
  return (
    <div>
      <header className="relative bg-accent dark:bg-slate-900 py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white"></path>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-wide">
            Nuestros Servicios
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-blue-100 font-light">
            Brindamos atención integral y especializada en diagnóstico y tratamiento para todas las etapas de la vida.
          </p>
        </div>
      </header>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-accent dark:text-blue-400 uppercase tracking-wide relative inline-block pb-3">
              Núcleos de Atención
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-secondary rounded-full"></span>
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Seleccione la categoría de interés para conocer más sobre nuestros programas especializados.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Niños', icon: 'child_care', desc: 'Evaluación y terapia integral para el desarrollo infantil temprano, lenguaje, habla y aprendizaje.' },
              { title: 'Adolescentes', icon: 'face', desc: 'Soporte en habilidades socioemocionales, orientación vocacional y estrategias de aprendizaje.' },
              { title: 'Adultos', icon: 'psychology', desc: 'Neuropsicología clínica, rehabilitación cognitiva y manejo de trastornos del habla adquiridos.' },
              { title: 'Docentes', icon: 'school', desc: 'Capacitaciones, asesoría institucional y programas de formación continua para profesionales.' }
            ].map((n, i) => (
              <div key={i} className="group bg-white dark:bg-slate-800 rounded-xl shadow-lg border-t-4 border-secondary hover:border-accent transition-all duration-300 p-8 text-center flex flex-col h-full transform hover:-translate-y-2">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mb-6 shadow-md text-white mx-auto group-hover:scale-110 transition-transform">
                  <span className="material-icons-round text-4xl">{n.icon}</span>
                </div>
                <h3 className="text-xl font-black text-accent dark:text-blue-300 mb-3 uppercase">{n.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6 flex-grow">{n.desc}</p>
                <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                  <a href="#" className="inline-flex items-center text-secondary font-bold text-xs uppercase hover:text-accent transition-colors">
                    Conoce más <span className="material-icons-round ml-1 text-sm">arrow_forward</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-100 dark:bg-slate-900/80 py-12 border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="bg-accent p-3 rounded-full text-white shadow-lg">
              <span className="material-icons-round text-3xl">medical_services</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-accent dark:text-white uppercase leading-tight">Evaluación Express</h3>
              <p className="text-gray-600 dark:text-gray-400 text-xs">Diagnóstico preliminar en menos de 48 horas.</p>
            </div>
          </div>
          <div className="h-8 w-px bg-gray-300 dark:bg-gray-700 hidden md:block"></div>
          <div className="flex items-center gap-4">
            <div className="bg-accent p-3 rounded-full text-white shadow-lg">
              <span className="material-icons-round text-3xl">video_camera_front</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-accent dark:text-white uppercase leading-tight">Teleconsulta</h3>
              <p className="text-gray-600 dark:text-gray-400 text-xs">Atención especializada desde casa.</p>
            </div>
          </div>
          <button className="bg-accent hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-full shadow-lg transition uppercase text-sm tracking-wider">
            Ver todos los programas
          </button>
        </div>
      </section>
    </div>
  );
};

export default Services;
