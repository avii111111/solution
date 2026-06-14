import { useState, useEffect } from 'react';
import { Calendar, MapPin, User, ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  company: z.string().min(2, "Company is required"),
  country: z.string().min(2, "Country is required"),
  eventId: z.string().min(1, "Please select an event")
});

type EventFormValues = z.infer<typeof formSchema>;

export default function Events() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<EventFormValues>({
    resolver: zodResolver(formSchema)
  });

  const upcomingEvents = [
    {
      id: "evt-001",
      title: "AI in Enterprise: 2026 Summit",
      date: "August 15, 2026",
      location: "London, UK & Virtual",
      description: "Join industry leaders to discuss the practical implementation of generative AI in large-scale organizations."
    },
    {
      id: "evt-002",
      title: "Automating Customer Experience Workshop",
      date: "September 02, 2026",
      location: "Virtual Webinar",
      description: "A deep dive hands-on workshop learning how to deploy and manage AI Virtual Assistants for customer support."
    },
    {
      id: "evt-003",
      title: "The Future of Digital Employees",
      date: "October 10, 2026",
      location: "New York, USA",
      description: "Explore how AI is changing the landscape of the workforce and what it means for the next decade."
    }
  ];

  const onSubmit = async (data: EventFormValues) => {
    setLoading(true);
    try {
      await addDoc(collection(db, "events_registrations"), {
        ...data,
        createdDate: new Date().toISOString()
      });
      setSuccess(true);
      reset();
    } catch (error) {
      console.error("Error submitting form", error);
      alert("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Upcoming Events</h1>
          <p className="text-xl text-slate-600">
            Join AI-Solutions at our upcoming summits, webinars, and masterclasses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Events List */}
          <div className="space-y-6">
            {upcomingEvents.map(evt => (
              <div key={evt.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <div className="bg-slate-100 p-4 rounded-xl text-center h-min flex flex-col items-center justify-center min-w-[80px]">
                    <span className="text-sm font-bold text-slate-500 uppercase">{evt.date.split(' ')[0].substring(0,3)}</span>
                    <span className="text-2xl font-black text-blue-600">{evt.date.split(' ')[1].replace(',','')}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{evt.title}</h3>
                    <p className="text-slate-600 text-sm mb-4">{evt.description}</p>
                    <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                      <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {evt.location}</div>
                      <div className="flex items-center gap-1"><User className="w-4 h-4" /> Speakers TBA</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Registration Form */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-lg relative overflow-hidden">
             {success ? (
                <div className="absolute inset-0 bg-white flex flex-col items-center justify-center z-10 text-center p-8">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Registration Confirmed</h3>
                  <p className="text-slate-600 mb-8">Thank you for registering. We have sent the event details to your email.</p>
                  <button onClick={() => setSuccess(false)} className="text-blue-600 font-medium hover:underline">Register for another event</button>
                </div>
             ) : null}

             <h2 className="text-2xl font-bold text-slate-900 mb-6">Join Our Events</h2>
             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input type="text" {...register("name")} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-none" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input type="email" {...register("email")} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-none" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Company</label>
                    <input type="text" {...register("company")} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-none" />
                    {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
                    <input type="text" {...register("country")} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-none" />
                    {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Select Event</label>
                  <select {...register("eventId")} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-none">
                    <option value="">Choose an event...</option>
                    {upcomingEvents.map(evt => (
                      <option key={evt.id} value={evt.id}>{evt.title} - {evt.date}</option>
                    ))}
                  </select>
                  {errors.eventId && <p className="text-red-500 text-xs mt-1">{errors.eventId.message}</p>}
                </div>
                
                <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors mt-4 flex items-center justify-center gap-2">
                  {loading ? "Registering..." : <>Register Now <ArrowRight className="w-4 h-4" /></>}
                </button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
}
