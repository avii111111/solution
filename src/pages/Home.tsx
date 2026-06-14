import { motion } from 'motion/react';
import { ArrowRight, Bot, Code, Zap, BarChart3, CheckCircle2, Shield, Globe } from 'lucide-react';
import { Link } from 'react-router';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white pt-24 pb-32">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px]"></div>
          <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                Build The Future With <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">AI-Powered</span> Business Solutions
              </h1>
              <p className="text-xl text-slate-300 mb-8 max-w-xl">
                Transform your workplace with intelligent virtual assistants, automation, and custom AI solutions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/schedule-demo" className="inline-flex h-12 items-center justify-center rounded-md bg-blue-600 px-8 font-medium text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:scale-105">
                  Schedule A Demo
                </Link>
                <Link to="/services" className="inline-flex h-12 items-center justify-center rounded-md border border-slate-700 bg-slate-800/50 px-8 font-medium text-white backdrop-blur-sm transition-all hover:bg-slate-800 hover:border-slate-600">
                  Explore Solutions
                </Link>
              </div>
              
              <div className="mt-12 flex items-center gap-6 text-sm text-slate-400">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <img key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 object-cover" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  ))}
                </div>
                <div>
                  <p className="font-medium text-white mb-1">Trusted by 500+ businesses</p>
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map(i => <span key={i}>★</span>)}
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 rounded-2xl transform rotate-3 scale-105 blur-lg"></div>
              <div className="relative bg-slate-800/80 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-6 border-b border-slate-700/50 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="text-xs text-slate-400 font-mono">dashboard.ai-solutions.io</div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                    <p className="text-sm text-slate-400 mb-1">Automation Rate</p>
                    <p className="text-3xl font-bold text-white">94.2%</p>
                  </div>
                  <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                    <p className="text-sm text-slate-400 mb-1">Hours Saved</p>
                    <p className="text-3xl font-bold text-blue-400">12,450</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center gap-4 bg-slate-900/30 p-3 rounded-lg border border-slate-700/30">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="h-2 w-24 bg-slate-700 rounded-full mb-2"></div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${80 - i * 15}%` }}
                            transition={{ duration: 1, delay: i * 0.2 }}
                            className="h-full bg-blue-500 rounded-full"
                          ></motion.div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 border-b border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-slate-500 mb-8 tracking-wider uppercase">Trusted by innovative businesses worldwide</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {['Acme Corp', 'GlobalTech', 'Nexus', 'Pinnacle', 'Stark Ind'].map((company, i) => (
              <div key={i} className="text-xl font-bold font-serif text-slate-400">{company}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[
               { val: '500+', label: 'Businesses Supported' },
               { val: '1000+', label: 'AI Solutions Delivered' },
               { val: '98%', label: 'Customer Satisfaction' },
               { val: '24/7', label: 'AI Support' }
             ].map((stat, i) => (
               <div key={i} className="text-center">
                 <p className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">{stat.val}</p>
                 <p className="text-slate-500 font-medium">{stat.label}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Business Problems We Solve</h2>
            <p className="text-lg text-slate-600">The modern workplace faces scaling challenges. AI is the key to breaking through barriers and driving unparalleled efficiency.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Slow Processes", desc: "Manual workflows reduce productivity.", color: "text-amber-500", bg: "bg-amber-50" },
              { icon: Bot, title: "Employee Support", desc: "Employees need faster digital assistance.", color: "text-blue-500", bg: "bg-blue-50" },
              { icon: Globe, title: "Customer Service", desc: "Businesses need intelligent support.", color: "text-emerald-500", bg: "bg-emerald-50" },
              { icon: Code, title: "Innovation Barriers", desc: "Companies struggle to adopt AI.", color: "text-purple-500", bg: "bg-purple-50" }
            ].map((feature, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-shadow duration-300">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.bg} ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Solutions */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Enterprise AI Solutions</h2>
              <p className="text-xl text-slate-400">Discover how our specialized intelligent systems can transform every aspect of your operational workflows.</p>
            </div>
            <Link to="/services" className="hidden md:flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium group">
              View all services 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-colors">
              <h3 className="text-2xl font-bold mb-4">1. AI Virtual Assistant</h3>
              <ul className="space-y-3 mb-8 text-slate-300">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" /> <span>AI chatbot</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" /> <span>Customer support automation</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" /> <span>Employee assistance</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" /> <span>Human handover system</span></li>
              </ul>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-colors">
              <h3 className="text-2xl font-bold mb-4">2. AI Software Solutions</h3>
              <ul className="space-y-3 mb-8 text-slate-300">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" /> <span>Custom AI applications</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" /> <span>Workflow automation</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" /> <span>Intelligent systems</span></li>
              </ul>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-colors">
              <h3 className="text-2xl font-bold mb-4">3. AI Prototype Development</h3>
              <ul className="space-y-3 mb-8 text-slate-300">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" /> <span>Rapid prototypes</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" /> <span>AI experiments</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" /> <span>MVP development</span></li>
              </ul>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-colors">
              <h3 className="text-2xl font-bold mb-4">4. Digital Employee Experience</h3>
              <ul className="space-y-3 mb-8 text-slate-300">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" /> <span>Workplace automation</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" /> <span>Productivity improvement</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600">A structured workflow to integrate intelligence into your business.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Analyze Business Needs" },
              { step: "02", title: "Design AI Strategy" },
              { step: "03", title: "Develop Solution" },
              { step: "04", title: "Deploy And Improve" }
            ].map((process, i) => (
              <div key={i} className="relative pt-8">
                <div className="absolute top-0 left-0 text-6xl font-bold text-slate-100 -z-10">{process.step}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 mt-4">{process.title}</h3>
                <div className="h-1 w-12 bg-blue-600 rounded-full mt-4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-600"></div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <svg className="absolute top-0 right-0 max-w-full" width="1000" height="1000" fill="none"><circle cx="800" cy="200" r="400" stroke="white" strokeWidth="2" strokeDasharray="4 4" /><circle cx="800" cy="200" r="600" stroke="white" strokeWidth="1" strokeDasharray="4 4" /></svg>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready To Transform Your Business With AI?</h2>
          <Link to="/schedule-demo" className="inline-flex h-14 items-center justify-center rounded-md bg-white px-8 text-lg font-bold text-blue-600 shadow-xl transition-all hover:scale-105 hover:bg-slate-50">
            Book Your Free AI Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
