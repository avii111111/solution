import { ArrowRight, BarChart } from 'lucide-react';
import { Link } from 'react-router';

export default function CaseStudies() {
  const studies = [
    {
      id: 1,
      industry: "Healthcare",
      company: "MediCare Plus",
      challenge: "Overwhelmed by patient scheduling requests, leading to long wait times and staff burnout.",
      solution: "Deployed an AI Virtual Assistant capable of handling natural language booking, triage queries, and CRM syncing.",
      impact: "Reduced wait times by 45%. Handled 10,000+ appointments automatically within the first month.",
      color: "blue"
    },
    {
      id: 2,
      industry: "Finance",
      company: "Apex Global Bank",
      challenge: "High cost of compliance checks and manual document verification for new accounts.",
      solution: "Custom AI Software Solution using advanced OCR and NLP to instantly verify IDs, analyze financial history, and flag risks.",
      impact: "Decreased onboarding time from 3 days to 4 hours. Saved $2.4M annually in operational costs.",
      color: "emerald"
    },
    {
      id: 3,
      industry: "Manufacturing",
      company: "SteelWorks Ind.",
      challenge: "Unpredictable machine failures causing massive production line downtime.",
      solution: "AI Predictive Maintenance system that analyzes acoustic and vibration data to forecast failures before they happen.",
      impact: "Zero unplanned downtime for 6 months. Increased overall production efficiency by 18%.",
      color: "amber"
    },
    {
      id: 4,
      industry: "Retail",
      company: "StyleHut eCommerce",
      challenge: "Generic product recommendations resulting in low conversion rates.",
      solution: "AI-driven hyper-personalization engine utilizing deep learning based on user browsing habits and real-time trends.",
      impact: "Increased conversion rate by 32%. AOV (Average Order Value) rose by 15%.",
      color: "purple"
    }
  ];

  return (
    <div className="pt-20 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Case Studies</h1>
          <p className="text-xl text-slate-600">
            See how organizations across various industries have transformed logic and metrics with AI-Solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {studies.map((study) => (
            <div key={study.id} className="group bg-slate-50 rounded-3xl p-8 border border-slate-200 hover:border-slate-300 transition-colors">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-${study.color}-100 text-${study.color}-700`}>
                    {study.industry}
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900">{study.company}</h2>
                </div>
                <div className={`p-3 rounded-xl bg-${study.color}-100 text-${study.color}-600`}>
                  <BarChart className="w-6 h-6" />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-widest mb-2">Challenge</h3>
                  <p className="text-slate-600">{study.challenge}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-widest mb-2">Solution</h3>
                  <p className="text-slate-600">{study.solution}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                  <div className={`absolute top-0 left-0 w-1 h-full bg-${study.color}-500`}></div>
                  <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-widest mb-2">Business Impact</h3>
                  <p className="text-slate-900 font-medium">{study.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center bg-slate-900 rounded-3xl p-12 relative overflow-hidden">
           <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full translate-y-1/2 scale-150"></div>
           <div className="relative z-10">
             <h2 className="text-3xl font-bold text-white mb-6">Your Company Could Be Next</h2>
             <Link to="/schedule-demo" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors">
               Start Your Project <ArrowRight className="w-5 h-5" />
             </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
