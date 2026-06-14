import { Search, FolderOpen, ArrowRight } from 'lucide-react';

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: "The Future Of AI At Work",
      category: "Future Trends",
      excerpt: "How Artificial Intelligence is fundamentally reshaping the organizational hierarchy and daily tasks of white-collar workers.",
      date: "June 10, 2026",
      readTime: "8 min read",
      img: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "How AI Improves Productivity",
      category: "Productivity",
      excerpt: "Real-world metrics and case studies indicating how specific generative AI applications increase developer and staff output.",
      date: "May 28, 2026",
      readTime: "5 min read",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "AI Automation For Businesses",
      category: "Automation",
      excerpt: "A step-by-step guide on analyzing, planning, and executing an AI-first automation strategy for mid-sized enterprises.",
      date: "May 15, 2026",
      readTime: "12 min read",
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const categories = ["All", "Future Trends", "Productivity", "Automation", "Case Studies", "Company News"];

  return (
    <div className="pt-20 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">AI Insights Blog</h1>
            <p className="text-xl text-slate-600">
              The latest research, news, and perspectives on Artificial Intelligence in the workplace.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full bg-slate-50 border border-slate-200 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
            />
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat, i) => (
            <button key={i} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article.id} className="group flex flex-col bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="w-full h-48 overflow-hidden relative">
                <img 
                  src={article.img} 
                  alt={article.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wide">
                  {article.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-4">
                  <span>{article.date}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  <a href="#">{article.title}</a>
                </h2>
                <p className="text-slate-600 mb-6 flex-1 text-sm leading-relaxed">
                  {article.excerpt}
                </p>
                <div className="pt-4 border-t border-slate-100">
                  <span className="inline-flex items-center text-blue-600 font-semibold group-hover:underline">
                    Read Article <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
