import { useState, useEffect } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { db, auth } from '../firebase';
import { LogOut, LayoutDashboard, Users, Calendar, MessageSquare, Trash2, Download } from 'lucide-react';
import { format } from 'date-fns';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,
  ArcElement, PointElement, LineElement
);

type RawInquiry = { id: string; [key: string]: any };
type RawDemo = { id: string; [key: string]: any };
type RawEvent = { id: string; [key: string]: any };

export default function Admin() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [inquiries, setInquiries] = useState<RawInquiry[]>([]);
  const [demos, setDemos] = useState<RawDemo[]>([]);
  const [events, setEvents] = useState<RawEvent[]>([]);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
      if(u) fetchData();
    });
    return () => unsubscribe();
  }, []);

  const fetchData = async () => {
    try {
      const p1 = getDocs(collection(db, 'inquiries')).then(snap => snap.docs.map(d => ({id: d.id, ...d.data()})));
      const p2 = getDocs(collection(db, 'demo_requests')).then(snap => snap.docs.map(d => ({id: d.id, ...d.data()})));
      const p3 = getDocs(collection(db, 'events_registrations')).then(snap => snap.docs.map(d => ({id: d.id, ...d.data()})));
      
      const [res1, res2, res3] = await Promise.all([p1, p2, p3]);
      setInquiries(res1);
      setDemos(res2);
      setEvents(res3);
    } catch(err) {
      console.error(err);
      alert("Error fetching data. Check Firebase rules.");
    }
  };

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => signOut(auth);

  const deleteRecord = async (collectionName: string, id: string) => {
    if(!confirm("Delete this record permanently?")) return;
    try {
      await deleteDoc(doc(db, collectionName, id));
      fetchData(); // Refresh
    } catch(err) {
      console.error(err);
      alert("Error deleting.");
    }
  };

  const exportCSV = (data: any[], filename: string) => {
    if(!data.length) return;
    const keys = Object.keys(data[0]).filter(k => k !== 'id');
    const csvContent = [
      keys.join(','),
      ...data.map(row => keys.map(k => `"${String(row[k] || '').replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md text-center border border-slate-200">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-3xl">A</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Admin Portal</h1>
          <p className="text-slate-500 mb-8">Sign in with an authorized account to access the dashboard.</p>
          <button 
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-colors"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  // Analytics Calculation
  const serviceCounts: Record<string, number> = {};
  demos.forEach(d => { serviceCounts[d.service] = (serviceCounts[d.service] || 0) + 1; });
  
  const countryCounts: Record<string, number> = {};
  inquiries.concat(demos).forEach(i => {
    if(i.country) {
      const c = i.country.trim().toUpperCase();
      countryCounts[c] = (countryCounts[c] || 0) + 1;
    }
  });

  // Monthly leads combining inquiries and demos
  const monthCounts: Record<string, number> = {};
  [...inquiries, ...demos].forEach(i => {
    if(i.createdDate) {
      try {
        const month = format(new Date(i.createdDate), 'MMM yyyy');
        monthCounts[month] = (monthCounts[month] || 0) + 1;
      } catch(e) {}
    }
  });

  const barData = {
    labels: Object.keys(serviceCounts),
    datasets: [{
      label: 'Demo Requests',
      data: Object.values(serviceCounts),
      backgroundColor: 'rgba(37, 99, 235, 0.8)',
    }]
  };

  const pieData = {
    labels: Object.keys(countryCounts),
    datasets: [{
      data: Object.values(countryCounts),
      backgroundColor: [
        '#2563eb', '#7c3aed', '#059669', '#d97706', '#dc2626', '#475569'
      ]
    }]
  };

  const lineData = {
    labels: Object.keys(monthCounts).sort(), // sort chronologically realistically
    datasets: [{
      label: 'Monthly Leads',
      data: Object.keys(monthCounts).sort().map(m => monthCounts[m]),
      borderColor: '#7c3aed',
      backgroundColor: 'rgba(124, 58, 237, 0.1)',
      fill: true,
      tension: 0.4
    }]
  };

  const TopCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
      <div className={`p-4 rounded-xl bg-${color}-50 text-${color}-600`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-slate-900 text-white p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl leading-none">A</span>
          </div>
          <span className="font-bold text-xl tracking-tight">Admin</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'inquiries', label: 'Inquiries', icon: MessageSquare },
            { id: 'demos', label: 'Demo Requests', icon: Calendar },
            { id: 'events', label: 'Event Registrations', icon: Users },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${activeTab === item.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-4 opacity-70">
            <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.email}`} alt="User" className="w-8 h-8 rounded-full" />
            <div className="text-xs truncate">
              <p className="font-medium text-white block truncate">{user.displayName}</p>
              <p className="text-slate-400 block truncate">{user.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors text-sm font-medium">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900 capitalize">
            {activeTab.replace('_', ' ')}
          </h2>
          {activeTab !== 'dashboard' && (
            <button 
              onClick={() => exportCSV(
                activeTab === 'inquiries' ? inquiries : activeTab === 'demos' ? demos : events, 
                `${activeTab}.csv`
              )}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          )}
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <TopCard title="Total Inquiries" value={inquiries.length} icon={MessageSquare} color="blue" />
              <TopCard title="Demo Requests" value={demos.length} icon={Calendar} color="emerald" />
              <TopCard title="Event Registrations" value={events.length} icon={Users} color="purple" />
              <TopCard title="Customer Count" value={new Set([...inquiries, ...demos].map(x=>x.email)).size} icon={LayoutDashboard} color="amber" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Most Requested Services</h3>
                <Bar data={barData} options={{ responsive: true }} />
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center">
                <h3 className="text-lg font-bold text-slate-900 mb-4 w-full text-left">Customer Countries</h3>
                <div className="w-3/4 max-w-sm">
                  <Pie data={pieData} options={{ responsive: true }} />
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Monthly Leads</h3>
              <div className="h-72">
                 <Line data={lineData} options={{ responsive: true, maintainAspectRatio: false }} />
              </div>
            </div>
          </div>
        )}

        {/* Tables */}
        {activeTab !== 'dashboard' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 font-bold">Email</th>
                    <th className="px-6 py-4 font-bold">Company</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    {activeTab === 'inquiries' && <th className="px-6 py-4 font-bold">Type</th>}
                    {activeTab === 'demos' && <th className="px-6 py-4 font-bold">Service</th>}
                    {activeTab === 'events' && <th className="px-6 py-4 font-bold">Event ID</th>}
                    <th className="px-6 py-4 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(activeTab === 'inquiries' ? inquiries : activeTab === 'demos' ? demos : events).map((row, i) => (
                    <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-900">{row.email}</td>
                      <td className="px-6 py-4 text-slate-600">{row.company}</td>
                      <td className="px-6 py-4 text-slate-600">
                        {row.createdDate ? format(new Date(row.createdDate), 'MMM d, yyyy') : 'Unknown'}
                      </td>
                      {activeTab === 'inquiries' && <td className="px-6 py-4 text-slate-600"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-xs">{row.inquiryType}</span></td>}
                      {activeTab === 'demos' && <td className="px-6 py-4 text-slate-600"><span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-md text-xs">{row.service}</span></td>}
                      {activeTab === 'events' && <td className="px-6 py-4 text-slate-600"><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-md text-xs">{row.eventId}</span></td>}
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => deleteRecord(
                            activeTab === 'inquiries' ? 'inquiries' : activeTab === 'demos' ? 'demo_requests' : 'events_registrations', 
                            row.id
                          )}
                          className="text-red-500 hover:text-red-700" title="Delete"
                        >
                          <Trash2 className="w-5 h-5 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {(activeTab === 'inquiries' ? inquiries : activeTab === 'demos' ? demos : events).length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-6 py-8 text-center text-slate-500">No records found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
