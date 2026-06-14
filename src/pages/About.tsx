import { Globe, Shield, Target, Lightbulb, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-20 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">About AI-Solutions</h1>
          <p className="text-xl text-slate-600">
            Based in Sunderland, UK, we help organizations improve their digital employee experience through Artificial Intelligence.
          </p>
        </div>

        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story</h2>
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              Founded by a team of AI researchers and Enterprise architects, AI-Solutions began with a single realization: the digital workplace is overwhelming for employees.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              We set out to build intelligent systems that work alongside humans, augmenting their capabilities and automating repetitive tasks, allowing teams to focus on strategy and creativity.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden bg-slate-100 relative h-80 shadow-inner">
            <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply"></div>
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="Team meeting" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-slate-900 text-white p-10 rounded-2xl shadow-xl">
            <Target className="w-10 h-10 text-blue-400 mb-6" />
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-slate-300 italic">
              "To innovate, promote, and deliver the future of digital employee experience by supporting people at work through Artificial Intelligence."
            </p>
          </div>
          <div className="bg-blue-600 text-white p-10 rounded-2xl shadow-xl">
            <Globe className="w-10 h-10 text-white/80 mb-6" />
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-lg text-white/90 italic">
              "To become a global AI solutions provider that transforms the way businesses operate."
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Lightbulb, title: "Innovation", desc: "Pushing boundaries in AI tech." },
              { icon: Shield, title: "Security", desc: "Enterprise-grade data protection." },
              { icon: Users, title: "Customer Success", desc: "Your growth is our victory." },
              { icon: Target, title: "Technology Excellence", desc: "Pristine, scalable code architecture." }
            ].map((v, i) => (
              <div key={i} className="text-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mx-auto mb-6">
                  <v.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-slate-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Leadership & Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { role: "CEO & Founder", name: "Sarah Jenkins" },
              { role: "Head of AI Engineering", name: "David Chen" },
              { role: "Lead Software Developer", name: "Marcus Torres" },
              { role: "Principal AI Consultant", name: "Emily Watson" }
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-200 mb-4 relative">
                  <img src={`https://i.pravatar.cc/400?img=${i+44}`} alt={member.name} className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                <p className="text-blue-600 font-medium text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
