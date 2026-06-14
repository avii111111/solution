import { Bot, Code2, FlaskConical, Target } from 'lucide-react';
import { Link } from 'react-router';

export default function Services() {
  const services = [
    {
      id: "ai-virtual-assistant",
      title: "AI Virtual Assistant",
      icon: Bot,
      desc: "Deploy conversational agents that understand context.",
      features: [
        "NLP conversations",
        "Customer support automation",
        "Employee assistance & onboarding",
        "Smart context recommendations",
        "Seamless human escalation"
      ],
      color: "blue"
    },
    {
      id: "ai-software",
      title: "AI Software Development",
      icon: Code2,
      desc: "Integrate intelligence directly into your core business applications.",
      features: [
        "Enterprise software intelligence",
        "Legacy system AI integration",
        "Business workflow automation",
        "Predictive modeling apps",
        "Custom computer vision tools"
      ],
      color: "purple"
    },
    {
      id: "ai-prototyping",
      title: "AI Prototyping",
      icon: FlaskConical,
      desc: "Test ideas fast with rapid AI prototype development.",
      features: [
        "MVP creation in weeks",
        "Proof of concept sandbox",
        "Rapid testing & validation",
        "Cost-effective experiments",
        "Investor-ready demos"
      ],
      color: "emerald"
    },
    {
      id: "ai-consulting",
      title: "AI Consulting",
      icon: Target,
      desc: "Expert guidance for your AI transformation journey.",
      features: [
        "Comprehensive AI strategy",
        "Technical implementation planning",
        "Business transformation roadmap",
        "Data readiness assessment",
        "AI ethics & security compliance"
      ],
      color: "amber"
    }
  ];

  return (
    <div className="pt-20 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Our Services</h1>
          <p className="text-xl text-slate-600">
            Comprehensive AI solutions engineered to modernize your workforce and accelerate business growth.
          </p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <div key={service.id} className={`bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 flex flex-col md:flex-row ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="p-10 md:p-16 flex-1 flex flex-col justify-center">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-${service.color}-50 text-${service.color}-600`}>
                  <service.icon className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">{service.title}</h2>
                <p className="text-lg text-slate-600 mb-8 max-w-md">{service.desc}</p>
                <div className="space-y-3 mb-10">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full bg-${service.color}-500 flex-shrink-0`}></div>
                      <span className="text-slate-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <Link to={`/schedule-demo?service=${service.id}`} className="inline-flex items-center justify-center rounded-md bg-slate-900 px-6 py-3 font-medium text-white transition-all hover:bg-slate-800">
                    Get Started With {service.title}
                  </Link>
                </div>
              </div>
              <div className="w-full md:w-2/5 md:min-h-full bg-slate-100 flex items-center justify-center p-8 relative">
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20"><svg width="100%" height="100%" fill="none" //... //
                /></div>
                {/* Visual placeholder */}
                <div className="w-full aspect-square max-w-sm bg-white rounded-3xl shadow-xl flex items-center justify-center border border-slate-200">
                   <div className="text-center p-6 opacity-30">
                     <service.icon className="w-24 h-24 mx-auto mb-4" />
                     <p className="font-mono text-sm tracking-widest">{service.id.toUpperCase()}_MODULE</p>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
