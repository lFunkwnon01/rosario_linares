
import React from 'react';

const Blog: React.FC = () => {
  return (
    <div className="bg-gray-50 dark:bg-slate-900 min-h-screen">
      <header className="relative bg-accent py-16 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white"></path>
          </svg>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Blog y Recursos Educativos</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto font-light">
            Artículos psicoeducativos, guías para padres y herramientas pedagógicas desarrolladas por nuestros especialistas.
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">
        <main className="lg:w-2/3 space-y-10">
          {/* Featured Post */}
          <article className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 group transition-shadow hover:shadow-xl">
            <div className="relative h-64 md:h-96 overflow-hidden">
              <img 
                alt="Post principal" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOc1CtLCEBpTQQtRI7AsD9Us6euDdtktWd6RX_2pz-OQUPMRp-0zIUj6K48182VLiGIpGXDJYTgafM6RHSamhuSkmTol8mYBU0Bp0wFxGBRiHKRl58jm_INas40EBfYkdcN7B67o5gmIghSnAri4Ccmi2JvTvXK7ec9mp76R3_H-sRtFKdrhSr_qVx0k5So90jCXXBAhI6Dbyv01YtSojAdnEvadZcmqd-kcd_7hYIUnfxeKm5Z6CowunttQvLoRSPORrZRDQijW3M" 
              />
              <div className="absolute top-4 left-4 bg-secondary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">DESTACADO</div>
            </div>
            <div className="p-8">
              <div className="flex items-center text-xs text-gray-500 mb-4 gap-4">
                <span className="flex items-center gap-1"><span className="material-icons-round text-sm">calendar_today</span> 12 Oct, 2023</span>
                <span className="flex items-center gap-1"><span className="material-icons-round text-sm">folder</span> Terapia de Lenguaje</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-slate-800 dark:text-white group-hover:text-primary transition">Estrategias lúdicas para estimular el lenguaje en casa</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">El juego es la herramienta más poderosa para el aprendizaje infantil. Descubre cinco actividades sencillas que puedes realizar con objetos cotidianos para potenciar el vocabulario y la expresión oral.</p>
              <button className="text-primary font-bold text-sm uppercase flex items-center gap-1 hover:text-secondary transition">Leer artículo completo <span className="material-icons-round text-sm">arrow_forward</span></button>
            </div>
          </article>

          {/* Post Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { cat: 'Psicopedagogía', title: 'Identificando las señales tempranas de dificultades', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjKrXQ_4jY6KnSiPRyn-YTjZ6xnYXMg5ddFldS6SAlqGhW5R3_5RKQsA3AVp9ICWsxzD1T0b3V02-esrTkjToI5PZwjkq4zg6ElrDKh7PUHkSf8ue2WMaG1NlHYTJokP659-UoqdL4nL6p_tJixgeOPzehxoG833lv3uE_tyQ0j0yxr16jGiQ5G6emSr6sXZAKUExcKL4RA_IdgwNDgB_aXqVvTh_I0umVxZQYwP_zvFSbycxrsHd0OpTAGzuYa0LnM4Pwf8lIdtiU' },
              { cat: 'Lectura', title: 'El impacto de la lectura compartida antes de dormir', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBncQrGPC1NXW_3yxrmuLZIyr-pRCEuXICPyhPMFa4Dqbvd1krxtoh0ENZP2WUgCOQlcnlEUVW1uxM08wC8rXkbxSah4mRHpxQgu4iGvQ9QMpOA1g4kvwwRbWrWCBSeJXpODusD6QN77jVVv3JeNTERwchh-XCtAiAjwGP--52gBGMmIUmYA4u3QffkvtoLo-Nku1aQjVlCgs7K1ffWg0q6W6E2ibrU96bViO1yr--CD7-UQ6xSb3LV6ZoUQvr4D-vzT3L_R-634TnK' }
            ].map((p, i) => (
              <article key={i} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden group">
                <div className="h-48 relative overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <span className="absolute bottom-3 left-4 text-white text-[10px] font-bold uppercase tracking-widest">{p.cat}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-slate-800 dark:text-white mb-3 line-clamp-2 group-hover:text-primary transition">{p.title}</h3>
                  <button className="text-primary font-bold text-xs uppercase hover:underline">Leer más</button>
                </div>
              </article>
            ))}
          </div>
        </main>

        <aside className="lg:w-1/3 space-y-8">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow border border-gray-100 dark:border-gray-700">
            <h3 className="font-bold mb-4 text-slate-800 dark:text-white pb-2 border-b">Buscar</h3>
            <div className="relative">
              <input className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg py-2.5 px-4 outline-none focus:ring-1 focus:ring-primary dark:text-white" placeholder="¿Qué estás buscando?" type="text" />
              <span className="material-icons-round absolute right-3 top-2.5 text-gray-400">search</span>
            </div>
          </div>

          <div className="bg-primary p-8 rounded-xl text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold text-xl mb-4">Newsletter</h3>
              <p className="text-blue-100 text-sm mb-6 leading-relaxed">Suscríbete para recibir mensualmente nuestros mejores recursos educativos.</p>
              <form className="space-y-3">
                <input className="w-full bg-white/10 border border-white/20 rounded-lg py-2.5 px-4 text-sm placeholder-blue-200 focus:ring-secondary outline-none" placeholder="Tu correo electrónico" type="email" />
                <button className="w-full bg-secondary hover:bg-orange-600 font-bold py-2.5 rounded-lg transition-colors text-sm uppercase tracking-wide">Suscribirse</button>
              </form>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Blog;
