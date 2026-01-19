
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="bg-gray-50 dark:bg-slate-900 min-h-screen">
      <section className="relative h-64 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <div className="absolute top-[-50%] left-[-10%] w-[500px] h-[500px] bg-primary rounded-full filter blur-3xl"></div>
           <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] bg-secondary rounded-full filter blur-3xl"></div>
        </div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-3">Contáctanos</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">Estamos aquí para escucharte y acompañarte en el proceso de aprendizaje.</p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white dark:bg-slate-800 p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 relative">
            <div className="absolute top-0 left-0 w-2 h-full bg-secondary rounded-l-2xl"></div>
            <h2 className="text-2xl font-bold text-primary mb-8 flex items-center gap-2">
              <span className="material-icons-round">mail</span> Envíanos un mensaje
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Nombre</label>
                  <input className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-1 focus:ring-primary dark:text-white" placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Apellidos</label>
                  <input className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-1 focus:ring-primary dark:text-white" placeholder="Tus apellidos" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-2">Correo Electrónico</label>
                <input className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-1 focus:ring-primary dark:text-white" placeholder="nombre@ejemplo.com" type="email" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-2">Mensaje</label>
                <textarea className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-1 focus:ring-primary dark:text-white h-32" placeholder="¿En qué podemos ayudarte?"></textarea>
              </div>
              <button className="w-full bg-primary hover:bg-blue-800 text-white font-bold py-4 rounded-xl shadow-lg transition-transform transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                ENVIAR MENSAJE <span className="material-icons-round text-sm">send</span>
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border-t-4 border-secondary text-center">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="material-icons-round text-secondary">location_on</span>
                </div>
                <h3 className="font-bold text-slate-800 dark:text-white mb-2">Visítanos</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Av. Caminos del Inca 254, Lima, Perú</p>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border-t-4 border-primary text-center">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="material-icons-round text-primary">call</span>
                </div>
                <h3 className="font-bold text-slate-800 dark:text-white mb-2">Llámanos</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Central: (01) 706-9000</p>
              </div>
            </div>

            <div className="w-full h-80 bg-gray-200 dark:bg-gray-700 rounded-2xl overflow-hidden shadow-inner relative group cursor-pointer">
              <img 
                alt="Map Background" 
                className="w-full h-full object-cover opacity-60 transition duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJtYJIJSPAnrGuZ1tCefOLHPU29wClniBXD7W4QcvVlLEZRjrUy3zcpF0azCeWl7L_fIl0y_wBvrGdvvfyXW_wWplTGLCgpl3MWZPFUyoYXFmdRmZhWQnxTfFwLYnVDY42TP3r9P1ACdAHppVsfum6yIjjKoV_vtwRUMjiBLybxEMheBKOluI_FyftxWjtvAvnWrDQObBCL04RE9wcKJKWoEvSKn9pafqle1pPo3RJd5xneRI5CpOmhjMaw2EDC115npXvRbt4luJn" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white dark:bg-slate-800 px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 animate-bounce">
                  <span className="material-icons-round text-primary">place</span>
                  <span className="font-bold text-slate-800 dark:text-white text-sm">Ver en Google Maps</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center md:justify-start gap-4">
              {['facebook', 'instagram', 'linkedin', 'youtube'].map((s, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
                  <span className="font-bold uppercase text-[10px]">{s.substring(0, 2)}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
