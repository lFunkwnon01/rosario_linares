
import React from 'react';

const About: React.FC = () => {
  return (
    <div>
      <section className="relative h-[450px] flex items-center overflow-hidden">
        <img 
          alt="Institute Interior" 
          className="absolute inset-0 w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPMnowbE8Ri_ITaphuhv05q2eoyxSBhgcOmjPHBx5zZvEnpBE6kvZTis9u3oUZlDXUilAC8SbA3_n5-0ZJ_Xa5QI4jVtLghtiTe7ZL7jXeqIqHBfJ0-DSU_NMTZ3v8-0AbOEB_J49FI11IvVRByBtrcENThXNjw2xRJFZFmH4jGCifz5j6DFKNkLURLd8BbXoLyepwnSuRd1UlhCFV3e_Z0s1cHqyUBKKoW82kcTwXB8qNu2G2izt7finOsVlSvc3B0fUrHfH-GAhX" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-teal-800/80 to-blue-900/60 mix-blend-multiply"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-6 border border-white/30">
              Est. 1998
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Dedicated to Holistic <br/>Human Development
            </h1>
            <p className="text-lg md:text-xl text-slate-100 font-light leading-relaxed max-w-2xl border-l-4 border-secondary pl-6">
              We are a community of specialists committed to excellence in educational and neuropsychological growth for children and adults.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative">
              <div className="relative grid grid-cols-2 gap-4">
                <img alt="Team" className="rounded-2xl shadow-lg w-full h-64 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxtHF4S_AxA9anWzhHT4M_Dmy4LrEgR-hDDw7XsF1ttjVJPANsr-MsBH4fRKGb-DXToVBX38UVbzIDfVa9X_qpehv96P_y4kL8goUghXyQbP2irtAx9Jmn8BXJiQCgBUAPS_pcJhRS7vCumzVQs8YW9kP5X9_qvV70u1pL6uVdlxUHmG6SMkrPpir4H6OcTXniCnGf10SUVjTt_bRNZfi9PLDNsJWgf61bfdbZESumYy3lZJfrMceADzb_VeJF8EmbMow15iC0L6ZH" />
                <img alt="Learning" className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8g_P_cQ0W7IxTEwTvF-nJpRs-G1_5lKqfgU7OIJmpRWmxtOD8TF5XrS4ef2H8EVDiPTcThNYPlgR898ZJyojOYRH9ob-2xZPGRxDBNyOI40v9YPbj9bG8zEByzeN08cTUi5X2jPl20_DDS_FFFRut62G3YaLxM9qjRc6KPRMLHtKVSlEmWFyWL_RVexLccjcVLlz4GZnjcYrjilfptVJsbAg5jqbtNbVdu1MHzhnwxfslYYwcykOvalJFJKFqIt1ZzgQ3yxNd4M0H" />
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 text-center min-w-[160px]">
                <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">25+</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide mt-1">Years of Service</p>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-secondary font-bold tracking-widest uppercase text-xs mb-3 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-secondary"></span> Our History
              </h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-6">Pioneering Neuropsychology in Lima</h3>
              <div className="prose prose-slate dark:prose-invert prose-lg text-slate-600 dark:text-slate-400 space-y-6">
                <p>
                  The Rosario Linares Institute began as a small clinic with a big vision: to provide comprehensive support for children facing learning challenges. Founded by Dr. Rosario Linares, our center has grown into a leading institution recognized for its warmth and scientific rigor.
                </p>
                <p>
                  Over the decades, we have expanded our services to include speech therapy, occupational therapy, and specialized educational programs. We believe in a multidisciplinary approach where every specialist works together to unlock the potential of each individual.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-3xl h-80 cursor-pointer">
              <img className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE4WnYnP0f9GLV1VUHtlD_zpttefD1d8Wko3Ls3XRKECHClyh_FzE-oba29cPfnUndAGZ7l-AQTKplaT2lX5JoJKATDnI5noS0sdWg2f4uQk1zHepUD0lqA90tE4ftATL8IdTum0VNywXQVj92ZuUZIKBwCGARHsJNAimE_NYM79b2bQgXv2Aj67Aab98P8H_B_afY_s3Xj4F4jS8hiwuYQcogtsoeo13v7ggKpKEhtwvBrzKAPwvpy9k6PDIncD6IiaJTwWh_uMNA" alt="Mission" />
              <div className="absolute inset-0 bg-primary/90 mix-blend-multiply transition-opacity group-hover:opacity-95"></div>
              <div className="absolute inset-0 p-10 flex flex-col justify-between text-white">
                <span className="material-icons-round text-4xl">flag</span>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Our Mission</h3>
                  <p className="text-sm text-cyan-50">To empower individuals through specialized diagnostic and therapeutic services, fostering autonomy.</p>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl h-80 cursor-pointer">
              <img className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpQcyqfAQM4qiZjRtXQ8Q0I9pVcxV1WPHdv4GBV34vTaFq8eXeJsllgOjLcYJdpvwPHcjnrNyLrevgURO1zkQ-2JH7BLlYXqLmiAwmpSIZuHbn0TPv01WypWSxQ-5DWVWj5xlMKkA5Dant9KRmgDU7F1Qmtko0s3CVtB7Ozo3vGiPLffcE-q17uwnt3-Jq4S8rzcEeHl21k5qHKew1gClKJWvVoXl49UONC8GaDyv54wbkiqxr4rPo4Gf41MTRDaH8v5OSD-6-lP9Z" alt="Vision" />
              <div className="absolute inset-0 bg-blue-700/90 mix-blend-multiply transition-opacity group-hover:opacity-95"></div>
              <div className="absolute inset-0 p-10 flex flex-col justify-between text-white">
                <span className="material-icons-round text-4xl">visibility</span>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Our Vision</h3>
                  <p className="text-sm text-blue-50">To be the national reference in neuropsychology and special education, recognized for innovation and empathy.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold tracking-wide uppercase text-xs mb-2">Professional Team</h2>
            <h3 className="text-3xl font-display font-bold text-slate-900 dark:text-white">Meet Our Specialists</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Dr. Rosario Linares', role: 'Founder & Neuropsychologist', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-MqrLf29GQe_4sD-LcCFO02kh7NRWJo2e2_ftIRhStHBubRbi2WVI38CTNnTRJ9IWoMcgcuqP5BGB2nLs3vv91Dgwvf4XVQ0iAdjqJP743YfM85ULHBnol2a8ZI15fdt2HHF6ci2HijfDTXO3fecp7CPGwnXhyIQlCkTpGXP7xZNwqCxHVFrhJFhriIaOsTm0efHaBg7mxCbKXPTJbqkp1ena5A3Rkp6E2wZEzgHMjDx9ebJCQMYmK8M7RardU6Sc2_M65uEF1KQd' },
              { name: 'Dr. Carlos Mendoza', role: 'Clinical Psychologist', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsj5TVdDcddhM133TYy7RB-knP3QAmUPekN73aVVt5cQdxsAUlT9DZZ43CcqV8QYyeoVHe2fVJHTNXMZm_tuk1oS-TjFyBZj-_FqLw_qb00pd6TqIMH9unUHoDgFRbS2-QK46YCwG4hj1mFqnf-SvVJ1oqnb3F6kxX2h8t3J4FP_7TNvtFOG1XSYTNfHUJ5TbQzTOPTJpVzoBk48zujmR-zMVll8RcPkKGrui5lAeyTK6L29rvAXomWyo0RBVjNSCvYOSWUZX0rJ7G' },
              { name: 'Ana Torres', role: 'Speech Therapist', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbtD5hEG2BbjVPbxAbR1VVD6xNlD0F_qrr5aChXfLdUqKB8YDvstM0LGMRlbtFTab47nricfRloGi1jryvkiSUZRhTO-jUm8p4qNhlQiy6vSH6NAnjg7Lm9UVIYoPYrLgVkGMOXVFF80QbWzrO4G8TG7GhGpPJihxLB7OhgyYFKSc5gaeOSLNeohSI6vpk0ytLO3i8E0qez3stQi-Fl2sJh5kmWm-enuxQRrimfQxsebFa-U4zgRde2FZTAxdJnTAAwAfcuStA5rTn' },
              { name: 'Miguel Angel', role: 'Occupational Therapist', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6CXVgTeHmntq_fuUCbEb_e-FU722uBFyHnNHzrgvWZNaGreg7GasecsdjSKL3bexlwQQh6lDSunQNbPfd_6a2Oo7GMEc_LvOdscBzo1eoA5zcxGaePBj4TA_vQQfVXuAyolox6iRidQAG_d7GTKbXjLDg3lTy1ro4WHMdUpQBkxg8enoQNT1mAWbqnRk8_QLWOwICsln2n1DqHShwgKH30DbRa3ngKZ_CYvzNJ7QKEBR4L-8-EBwxzgShe7V-o8nMq1AAsG3kotPQ' }
            ].map((s, i) => (
              <div key={i} className="group bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="h-72 overflow-hidden relative">
                  <img alt={s.name} className="w-full h-full object-cover transition-transform group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0" src={s.img} />
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">{s.name}</h4>
                  <p className="text-secondary text-xs font-bold uppercase tracking-wide">{s.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
