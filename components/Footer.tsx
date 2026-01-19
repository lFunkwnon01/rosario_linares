
import React from 'react';
import { Page } from '../App';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-primary dark:bg-slate-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white/20 rounded flex items-center justify-center font-bold">R</div>
              <span className="font-display font-bold text-xl">Rosario Linares</span>
            </div>
            <p className="text-cyan-100 text-sm leading-relaxed mb-6">
              Comprometidos con el desarrollo integral de la infancia y la adolescencia a través de la excelencia en neuropsicología y educación.
            </p>
            <div className="flex gap-4">
              {['FB', 'IG', 'LN'].map(social => (
                <a key={social} href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/30 flex items-center justify-center transition-colors">
                  <span className="text-sm font-bold">{social}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Instituto</h4>
            <ul className="space-y-3 text-cyan-100 text-sm">
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">Quiénes somos</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">Equipo Profesional</button></li>
              <li><button onClick={() => onNavigate('programs')} className="hover:text-white transition-colors">Metodología</button></li>
              <li><a href="#" className="hover:text-white transition-colors">Bolsa de Trabajo</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Servicios</h4>
            <ul className="space-y-3 text-cyan-100 text-sm">
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Evaluación Neuropsicológica</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Terapia de Lenguaje</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Terapia de Aprendizaje</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Capacitación Docente</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Contáctanos</h4>
            <ul className="space-y-4 text-cyan-100 text-sm">
              <li className="flex items-start gap-3">
                <span className="material-icons-round text-secondary mt-0.5">location_on</span>
                <span>Av. Javier Prado Este 2501,<br/>San Borja, Lima, Perú</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-icons-round text-secondary">phone</span>
                <span>(01) 706-9000</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-icons-round text-secondary">email</span>
                <span>contacto@rosariolinares.edu.pe</span>
              </li>
            </ul>
            <a href="#" className="mt-6 inline-block border border-white/30 hover:bg-white/10 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
              <span className="flex items-center gap-2">
                <span className="material-icons-round text-sm">book</span> Libro de Reclamaciones
              </span>
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cyan-200/60">
          <div>© 2024 Instituto Rosario Linares. Todos los derechos reservados.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Políticas de Privacidad</a>
            <a href="#" className="hover:text-white">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
