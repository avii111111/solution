import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Calendar as CalendarIcon, CheckCircle, ArrowRight } from 'lucide-react';
import { useSearchParams } from 'react-router';

const demoSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(5, "Valid phone is required"),
  company: z.string().min(2, "Company is required"),
  country: z.string().min(2, "Country is required"),
  service: z.string().min(1, "Please select a service"),
  date: z.string().min(1, "Preferred date is required"),
  requirements: z.string().min(5, "Please briefly describe your requirements")
});

type DemoFormValues = z.infer<typeof demoSchema>;

export default function ScheduleDemo() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const prefilledService = searchParams.get('service');

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<DemoFormValues>({
    resolver: zodResolver(demoSchema)
  });

  useEffect(() => {
    if(prefilledService) {
      if(prefilledService === 'ai-virtual-assistant') setValue('service', 'AI Virtual Assistant');
      if(prefilledService === 'ai-software') setValue('service', 'AI Software Solutions');
      if(prefilledService === 'ai-prototyping') setValue('service', 'AI Prototyping');
      if(prefilledService === 'ai-consulting') setValue('service', 'AI Consulting');
    }
  }, [prefilledService, setValue]);

  const onSubmit = async (data: DemoFormValues) => {
    setLoading(true);
    try {
      await addDoc(collection(db, "demo_requests"), {
        ...data,
        status: "Pending",
        createdDate: new Date().toISOString()
      });
      setSuccess(true);
      reset();
    } catch (error) {
      console.error("Error submitting demo request", error);
      alert("System error. Please try again or contact support.");
    } finally {
      setLoading(false);
    }
  };

  const services = [
    "AI Virtual Assistant",
    "AI Software Solutions",
    "AI Prototyping",
    "AI Consulting",
    "Not Sure Yet"
  ];

  if (success) {
    return (
      <div className="pt-20 pb-24 bg-slate-50 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-xl w-full bg-white p-12 rounded-3xl shadow-xl border border-slate-200 text-center">
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Demo Requested!</h1>
          <p className="text-lg text-slate-600 mb-8">
            Thank you for requesting a demo. Your requirements have been saved securely. Our team will review your information and send a calendar invitation to confirm your preferred date.
          </p>
          <button 
            onClick={() => setSuccess(false)} 
            className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 bg-slate-50 min-h-[calc(100vh-200px)] flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="text-5xl font-bold text-slate-900 mb-4">Schedule a Live Demo</h1>
        <p className="text-xl text-slate-600">
          See our enterprise AI solutions in action. Fill out the form below and one of our specialists will guide you through the platform.
        </p>
      </div>

      <div className="w-full max-w-4xl bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                <input type="text" {...register("name")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="John Doe" />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Work Email</label>
                <input type="email" {...register("email")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="john@company.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone</label>
                  <input type="tel" {...register("phone")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="+1 234 567 890" />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Country</label>
                  <input type="text" {...register("country")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="United States" />
                  {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Company Name</label>
                <input type="text" {...register("company")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="Acme Corp" />
                {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>}
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Interested Service</label>
                <select {...register("service")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all">
                  <option value="">Select a service...</option>
                  {services.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Preferred Date for Demo</label>
                <div className="relative">
                  <input type="date" {...register("date")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pl-12 focus:ring-2 focus:ring-blue-600 outline-none transition-all" />
                  <CalendarIcon className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
                {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Business Requirements (Briefly describe)</label>
                <textarea {...register("requirements")} rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none resize-none transition-all" placeholder="What are you hoping to achieve with AI?"></textarea>
                {errors.requirements && <p className="text-red-500 text-xs mt-1">{errors.requirements.message}</p>}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end">
            <button type="submit" disabled={loading} className="w-full md:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-10 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2">
              {loading ? "Processing Request..." : <>Confirm Demo Request <ArrowRight className="w-5 h-5" /></>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
