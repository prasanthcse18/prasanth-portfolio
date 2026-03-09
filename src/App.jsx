import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-teal-200">
      
      {/* Hero Section */}
      <header className="bg-slate-900 text-white pt-24 pb-20 px-6 border-b-4 border-teal-500">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">
            Prasanth Ganesan
          </h1>
          <h2 className="text-2xl md:text-3xl text-slate-300 font-light mb-8">
            Lead Frontend Engineer | Angular Architect | React Ecosystem
          </h2>
          <div className="flex flex-wrap gap-6 text-sm font-medium text-slate-400">
            <div className="flex flex-wrap gap-6 text-sm font-medium text-slate-400">
            <span className="flex items-center gap-2">📍 Salem, Tamil Nadu, India</span>
            <a href="mailto:erprasanthcs@gmail.com" className="flex items-center gap-2 hover:text-teal-400 transition-colors">✉️ erprasanthcs@gmail.com</a>
            <a href="tel:+919500249898" className="flex items-center gap-2 hover:text-teal-400 transition-colors">📞 +91-9500249898</a>
            <a href="https://www.linkedin.com/in/erprasanthcse/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-teal-400 transition-colors">🔗 LinkedIn</a>
            <a href="https://github.com/prasanthcse18" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-teal-400 transition-colors">💻 Github</a>
          </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16 space-y-20">
        
        {/* Professional Summary */}
        <section>
          <h3 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-8 h-1 bg-teal-500 rounded-full"></span>
            Professional Summary
          </h3>
          <p className="text-lg leading-relaxed text-slate-600 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            Staff-level Frontend Engineer and Technical Architect with 8+ years of experience designing scalable web infrastructure and high-performance enterprise applications. Specialized in deep JavaScript/TypeScript fundamentals, DOM optimization, and driving cross-functional technical initiatives. Certified in Google Cloud Generative AI, passionate about building the resilient infrastructure required for next-generation, AI-integrated software.
          </p>
        </section>

        {/* Technical Arsenal */}
        <section>
          <h3 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-8 h-1 bg-teal-500 rounded-full"></span>
            Technical Arsenal
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 hover:border-teal-200">
              <h4 className="font-bold text-teal-600 mb-3">Languages</h4>
              <p className="text-slate-600 text-sm leading-relaxed">TypeScript, Modern JavaScript (ES6+), HTML5, CSS3, SQL</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 hover:border-teal-200">
              <h4 className="font-bold text-teal-600 mb-3">Frameworks & Libraries</h4>
              <p className="text-slate-600 text-sm leading-relaxed">Angular 17+, RxJS, PrimeNG, NgRx, React.js, Tailwind CSS</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 hover:border-teal-200">
              <h4 className="font-bold text-teal-600 mb-3">Architecture</h4>
              <p className="text-slate-600 text-sm leading-relaxed">DOM Optimization, Micro-Frontend Concepts, Core Web Vitals, Reusable Component Libraries</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 hover:border-teal-200">
              <h4 className="font-bold text-teal-600 mb-3">Cloud & DevOps</h4>
              <p className="text-slate-600 text-sm leading-relaxed">Git, CI/CD Pipelines, Webpack, Azure, GCP</p>
            </div>
          </div>
        </section>

        {/* Work Experience */}
        <section>
          <h3 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
            <span className="w-8 h-1 bg-teal-500 rounded-full"></span>
            Work Experience
          </h3>
          
          <div className="space-y-12">
            {/* TCS */}
            <div className="relative pl-8 md:pl-0">
              <div className="md:flex justify-between items-baseline mb-4">
                <div>
                  <h4 className="text-2xl font-bold text-slate-800">Tata Consultancy Services</h4>
                  <p className="text-teal-600 font-semibold text-lg">I.T Analyst (Lead Frontend Engineer)</p>
                </div>
                <div className="text-left md:text-right mt-2 md:mt-0">
                  <span className="inline-block bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-medium">Apr 2022 - Present</span>
                  <p className="text-slate-500 text-sm mt-1">Kochi, Kerala</p>
                </div>
              </div>
              <ul className="list-none space-y-3 text-slate-600">
                <li className="flex gap-3"><span className="text-teal-500">▹</span> Led a frontend team in the architecture and development of proprietary, data-intensive products, engineering large-scale data grids for maximum speed using Angular 17 and PrimeNG.</li>
                <li className="flex gap-3"><span className="text-teal-500">▹</span> Drove a 30% reduction in user-reported bugs by implementing rigorous code reviews, automated testing, and advanced DOM optimization techniques.</li>
                <li className="flex gap-3"><span className="text-teal-500">▹</span> Optimized core web vitals and client-side rendering speed, significantly reducing initial load times and bundle sizes for large-scale deployments by re-architecting build pipelines.</li>
                <li className="flex gap-3"><span className="text-teal-500">▹</span> Mentored junior developers on best practices for Angular development, RxJS state management, and practical software design patterns, improving team velocity by 15%.</li>
              </ul>
            </div>

            {/* Orion */}
            <div className="relative pl-8 md:pl-0">
              <div className="md:flex justify-between items-baseline mb-4">
                <div>
                  <h4 className="text-2xl font-bold text-slate-800">Orion Innovation</h4>
                  <p className="text-teal-600 font-semibold text-lg">Software Engineer</p>
                </div>
                <div className="text-left md:text-right mt-2 md:mt-0">
                  <span className="inline-block bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-medium">Jan 2018 - Apr 2022</span>
                  <p className="text-slate-500 text-sm mt-1">Coimbatore, Tamil Nadu</p>
                </div>
              </div>
              <ul className="list-none space-y-3 text-slate-600">
                <li className="flex gap-3"><span className="text-teal-500">▹</span> Developed and maintained multiple high-traffic web applications using Angular, ensuring high performance and a seamless user experience for over 5000 monthly active users.</li>
                <li className="flex gap-3"><span className="text-teal-500">▹</span> Engineered complex data visualizations and dashboards using Qlik Sense, providing actionable business insights that led to a 10% improvement in operational efficiency.</li>
                <li className="flex gap-3"><span className="text-teal-500">▹</span> Collaborated with database administrators to design and optimize database schemas in DB2 and MS SQL, ensuring data integrity and performance.</li>
                <li className="flex gap-3"><span className="text-teal-500">▹</span> Promoted from Trainee Associate to Software Engineer within 18 months due to exceptional technical skills and dedication.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section>
          <h3 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-8 h-1 bg-teal-500 rounded-full"></span>
            Personal Project
          </h3>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="text-xl font-bold text-slate-800">React Task Tracker</h4>
            <p className="text-slate-600 mt-2 text-sm leading-relaxed">
              Designed and engineered a scalable task management application to showcase modern React development patterns. Utilized advanced React Hooks, functional components, and robust state management to deliver a responsive, performant user interface outside of the enterprise Angular ecosystem.
            </p>
          </div>
        </section>

        {/* Certifications & Education */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <span className="w-6 h-1 bg-teal-500 rounded-full"></span>
              Certification & Awards
            </h3>
            <ul className="space-y-4 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="text-xl">🏆</span>
                <div>
                  <p className="font-bold text-slate-800">Google Cloud Certified in Generative AI</p>
                  <p className="text-sm">Google Cloud | Aug-2025</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl">🏅</span>
                <div>
                  <p className="font-bold text-slate-800">MongoDB Associate Certificate</p>
                  <p className="text-sm">MongoDB University | Feb-2025</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl">⭐</span>
                <div>
                  <p className="font-bold text-slate-800">Best Team Player Award</p>
                  <p className="text-sm">Tata Consultancy Services | Apr-2025</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <span className="w-6 h-1 bg-blue-500 rounded-full"></span>
              Education
            </h3>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h4 className="text-xl font-bold text-slate-800">B.E. in Computer Science and Engineering</h4>
              <p className="text-teal-600 font-medium mt-1">Narasu's Sarathy Institute of Technology</p>
              <p className="text-slate-500 text-sm mt-2">2014-2018</p>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}