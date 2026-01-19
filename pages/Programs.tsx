
import React from 'react';

const Programs: React.FC = () => {
  return (
    <div>
      <header className="relative bg-primary py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 md:px-12 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Programas y Cursos</h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            Formación especializada en neuropsicología y educación para profesionales comprometidos con la excelencia y el desarrollo humano.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-12 py-12">
        {/* Filters Bar */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg -mt-20 relative z-20 mb-12 border border-gray-100 dark:border-gray-700">
          <form className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="col-span-1 md:col-span-1">
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Buscar</label>
              <div className="relative">
                <input className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-primary focus:border-primary dark:text-white" placeholder="Nombre del curso..." type="text"/>
                <span className="material-icons-round absolute left-3 top-2.5 text-gray-400 text-sm">search</span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Modalidad</label>
              <select className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg py-2 px-4 text-sm focus:ring-primary focus:border-primary dark:text-white">
                <option>Todas las modalidades</option>
                <option>Online (En vivo)</option>
                <option>Presencial</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Dirigido a</label>
              <select className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg py-2 px-4 text-sm focus:ring-primary focus:border-primary dark:text-white">
                <option>Todos los públicos</option>
                <option>Psicólogos</option>
                <option>Docentes</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Fecha de Inicio</label>
              <select className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg py-2 px-4 text-sm focus:ring-primary focus:border-primary dark:text-white">
                <option>Próximos incios</option>
                <option>Este mes</option>
              </select>
            </div>
          </form>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">Oferta Académica <span className="text-primary font-normal text-lg ml-2">(6 cursos disponibles)</span></h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { tag: 'DIPLOMADO', dur: '6 MESES', mode: 'ONLINE EN VIVO', title: 'Neuropsicología Infantil y del Aprendizaje', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXB1gchDATBC2zu59wNxESjwOS4moAbsQQHYStmIj4L8c4nuvDHe44FFTHi-Dbmhnh3BMzEd1zOpIymKzpYopNM3r7858jim9JwDdH9_g6Ud9xTjMztQjPly7qCs9qHPlYEnMw-x49nC_Uo1iK_aeN1LyM4QF_i3QLYwoTSeK0P6KP_e9SSzzrxHkcDvJ718yle9ljh5gw-EYGXl865hd5bj5pPjslPL4tSQloqAID9lqwfokg6Lv7XaHCOWA8tXtb3e-5hB5jRNyw' },
            { tag: 'CURSO CORTO', dur: '4 SEMANAS', mode: 'PRESENCIAL', title: 'Estrategias de Intervención en TEL', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGiYSYInsk4iMnoFQ47fpr8M8kR9x1Q0pHE4MWlYK3JUUSDhFMoSRhO9-kYyyoMHPtfKI9S-J6cpD8WcTqllbxEGzn7dW2uEy_YrigAfU3dVUhJGcUALpKLOMa9NHwyuTfMW84kGw3SZIqi55N9pmV1eZJi7gtoSGcu1AltGfdwKn43e44gwuPM99eDdH5cxgIfEa1pRfleZZXSLqopLYXM0T3BJaGsdUfUY3lw_D_fBeBw74keQ6mqK7DnhZd75t6DcOSTyDTOF7k' },
            { tag: 'MOOC', dur: 'AUTO-RITMO', mode: 'ASINCRÓNICO', title: 'Comprendiendo el Espectro Autista', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAO5TFTAtZ-FB-Jph-d5lql_x8pdrMYXZpEBSVIcPqgD8TtM6vIjzosgwu6t7HwWqRbaFBViP9Fwix8RHHv37HCwyErYwoeCabQNguh_D-00GOYI4h315NvMAXccRMyYmDCgHLF6XBlQptsgQR4nVP2e3FKaSpNLu_QVw9H1gV7rFZAaKM7L_F-jJwdQw2ekUhBNQjQrtqYsRQ9sCJNUn9eh8UsVo24OMeYLSBSzKSatqTNQUrQRKOPrsFEncx0yTgsNNNenqLnVb-E' },
            { tag: 'ESPECIALIZACIÓN', dur: '8 MESES', mode: 'ONLINE EN VIVO', title: 'Gestión e Innovación Educativa', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkdI-e7wKHOEqrKG1EfVBmIoyGgT0xufJSDelcL2zmfmzIfuqSSAmqq1rKnqfzLJ0Mgwp8ByA-jl4fzaeAqr4IKhcpqTWMkLoeZz9bUzLNYmK0CvWtwMBhflfbCttf8xY7zSXBEJRDXOhizVrmuVC1DVVia11W-CEwqZ6ApbIjSMi0uiEgrbhtSQHBNmU7nwPtygYL3vvtg5KB0YKsmZrwia9baXIEwc2f6hI4K5tvj9TGrJebzrxdq5DW19VY6Ig364yYyHwLr02l' },
            { tag: 'WORKSHOP', dur: '2 DÍAS', mode: 'PRESENCIAL', title: 'Instrumentos de Evaluación Cognitiva', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAd1ckfcqjGMhR5y6_nr-bta0MRbq8BAgHJPT7dRv-TPQ0kmO8g_BD26eKgOmlmUZDpk5hnYb0hoAFpBR_9YEB9-n1WR5KJgbP2wdHbW4imsE3-NQWt2MDs2pjzZx5_kH2LFYnNeZWFDghZNpv6s1Xs7r0kZ9xYRCRDPsygrO-XAN8zFmwEKMgzLzEkP86d_79IBmLi0sbnIVzaNPuPNeosPXJZVmlbyC0RtyF5JwJlFBhq-ifuc-TKKoJSeWfHUnFP-2ZYw7YacNCK' },
            { tag: 'CURSO', dur: '3 MESES', mode: 'ONLINE EN VIVO', title: 'Dificultades de Aprendizaje: Dislexia', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKJPppIqL4W-yC_ShUkNhIIDjHKId69gaIigPY4jtRk_sUsEWLGokOUlLQaFimDOVfTIaIAHUZ1jC5Ak3O6CcgDJ8n6prl85twX0M29SSAKrdC2kltzqmDgwwo5ER_r6bj8vDf4AHVEkXZf54wepnhFL5N7AVYJzLtmnoia4-IvzugPOCcuNE4SbtPLKX9Ew8S42BHm0s-MnokvjU0nK9ZF6NEHfx_pgPDa9jmSzKQilDJ87UsAuUPRskmoDfmKcYsP7K_DGy7DjHx' }
          ].map((c, i) => (
            <article key={i} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col group">
              <div className="relative h-48 overflow-hidden">
                <div className={`absolute top-4 right-4 z-10 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm ${c.mode.includes('ONLINE') ? 'bg-secondary' : 'bg-green-600'}`}>
                  {c.mode}
                </div>
                <img alt={c.title} className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500" src={c.img} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-3 text-[10px] font-bold text-primary dark:text-blue-400">
                  <span className="bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded tracking-wide">{c.tag}</span>
                  <span className="text-gray-400">•</span>
                  <span>{c.dur}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 group-hover:text-primary transition line-clamp-2">
                  {c.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 leading-relaxed">
                  Adquiere herramientas profesionales desde una perspectiva clínica y educativa actualizada.
                </p>
                <button className="mt-auto w-full bg-primary hover:bg-blue-800 text-white font-bold py-2.5 rounded-lg transition text-sm">
                  Ver Detalles e Inscribirse
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Programs;
