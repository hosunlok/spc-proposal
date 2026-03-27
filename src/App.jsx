import React, { useState, useEffect } from 'react';
import { 
  ChevronDown,
  ChevronRight,
  Landmark, 
  TrendingUp, 
  ShieldCheck,
  PieChart,
  Users,
  Target,
  FileText,
  Building,
  Lightbulb,
  Calendar,
  DollarSign,
  CheckCircle,
  Briefcase,
  Database,
  Lock,
  ShoppingCart,
  Calculator
} from 'lucide-react';

// Import badge image from assets
import badge from './assets/school_badge.png';

// Custom SVG Component for the College Crest
const CollegeCrest = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className}>
    <circle cx="50" cy="50" r="48" fill="none" stroke="#003366" strokeWidth="2"/>
    <path d="M50 15 L85 35 V70 L50 90 L15 70 V35 Z" fill="#912424" />
    <path d="M35 45 H65 M35 55 H65 M35 65 H55" stroke="#C5A059" strokeWidth="3" strokeLinecap="round" />
    <path d="M50 25 V40" stroke="#C5A059" strokeWidth="2" />
    <text x="50" y="82" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="serif">EST. 1851</text>
  </svg>
);

// Custom SVG Donut Chart for the Calculator
const DonutChart = ({ staffCost, studentCost }) => {
  const total = staffCost + studentCost || 1; // Prevent division by zero
  const staffPct = (staffCost / total) * 100;
  const studentPct = (studentCost / total) * 100;
  
  // SVG circle circumference formula: 2 * pi * r
  // For r=15.9155, circumference is exactly 100
  const r = 15.9155;
  const circumference = 100;
  
  const staffDash = `${staffPct} ${circumference - staffPct}`;
  const studentDash = `${studentPct} ${circumference - studentPct}`;

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg viewBox="0 0 40 40" className="w-full h-full -rotate-90">
        {/* Background ring */}
        <circle cx="20" cy="20" r={r} fill="transparent" stroke="#f1f5f9" strokeWidth="6" />
        
        {/* Staff Ring */}
        {staffCost > 0 && (
          <circle 
            cx="20" cy="20" r={r} fill="transparent" stroke="#003366" strokeWidth="6"
            strokeDasharray={staffDash} strokeDashoffset="0"
            className="transition-all duration-500 ease-in-out"
          />
        )}
        
        {/* Student Ring */}
        {studentCost > 0 && (
          <circle 
            cx="20" cy="20" r={r} fill="transparent" stroke="#912424" strokeWidth="6"
            strokeDasharray={studentDash} strokeDashoffset={-staffPct}
            className="transition-all duration-500 ease-in-out"
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Total HKD</span>
        <span className="text-lg font-bold text-[#003366]">${(staffCost + studentCost).toLocaleString()}</span>
      </div>
    </div>
  );
};

const CollapsibleSection = ({ title, children, icon: Icon, defaultOpen = false, rightBadge = null }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border border-slate-200 rounded-xl mb-4 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 flex items-center justify-between text-left bg-white transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-lg ${isOpen ? 'bg-[#912424] text-white' : 'bg-slate-100 text-[#003366]'}`}>
            <Icon size={20} />
          </div>
          <span className="font-bold text-slate-800 text-lg">{title}</span>
        </div>
        <div className="flex items-center gap-4">
          {rightBadge && (
            <span className="hidden sm:inline-block px-3 py-1 bg-slate-100 text-slate-600 text-sm font-semibold rounded-full">
              {rightBadge}
            </span>
          )}
          <ChevronDown className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={20} />
        </div>
      </button>
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 pt-0 border-t border-slate-100 text-slate-600 leading-relaxed bg-slate-50/50">
          {children}
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState('research');

  // Budget Calculator State
  const [calcTier, setCalcTier] = useState('std');
  const [staffCount, setStaffCount] = useState(50);
  const [studentCount, setStudentCount] = useState(0);
  
  const PRICING = { std: 156, prm: 375 }; // HKD per year based on new research

  return (
    <div className="min-h-screen bg-[#f4f6f8] text-slate-800 font-sans p-4 md:p-8 selection:bg-[#912424]/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Executive Header */}
        <div className="bg-white rounded-t-2xl shadow-xl border border-slate-200 overflow-hidden mb-0">
          <div className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 border-b-8 border-[#003366]">
            <div className="w-40 h-40 flex-shrink-0 flex items-center justify-center bg-white rounded-full border-4 border-slate-100 shadow-inner overflow-hidden">
              <img
                src={badge}
                alt="St. Paul's College Crest"
                className="w-full h-full object-contain p-2"
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-[#912424] font-serif text-3xl md:text-5xl font-bold tracking-tight mb-2">
                ST. PAUL'S COLLEGE
              </h1>
              <h2 className="text-[#003366] font-bold text-sm md:text-lg tracking-[0.25em] mb-4 uppercase">
                AI Integration & Digital Transformation Strategy
              </h2>
              <p className="text-slate-500 max-w-2xl text-sm md:text-base leading-relaxed">
                A comprehensive strategic framework aligning global AI advancements with the academic rigor, data sovereignty, and administrative excellence of St. Paul's College.
              </p>
            </div>
          </div>

          {/* Navigation Tabs - Expanded to 8 Items */}
          <div className="bg-[#003366] overflow-hidden">
            <nav className="flex text-white p-2 gap-2 overflow-x-auto scrollbar-hide snap-x">
              {[
                { id: 'research', icon: PieChart, label: 'HK Ecosystem' },
                { id: 'gap', icon: Target, label: 'Gap Analysis' },
                { id: 'strategic', icon: Lock, label: 'Strategic Case' },
                { id: 'proposal', icon: FileText, label: 'Proposal' },
                { id: 'timeline', icon: Calendar, label: 'Action Plan' },
                { id: 'acquisition', icon: ShoppingCart, label: 'Acquisition Guide' },
                { id: 'resources', icon: DollarSign, label: 'Resources' },
                { id: 'calculator', icon: Calculator, label: 'Budget Modeler' }
              ].map((tab) => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-[160px] snap-start flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-white text-[#003366] shadow-md scale-[1.02]' : 'text-blue-100 hover:bg-white/10'}`}
                >
                  <tab.icon size={16} /> {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="bg-white rounded-b-2xl shadow-xl border border-slate-200 border-t-0 p-6 md:p-10 min-h-[700px]">
          
          {/* TAB 1: RESEARCH (HK ECOSYSTEM) */}
          {activeTab === 'research' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-10 border-l-8 border-[#912424] pl-6 py-2">
                <h3 className="text-3xl font-bold text-[#003366] mb-2 tracking-tight">Hong Kong AI Education Ecosystem</h3>
                <p className="text-slate-500 text-lg">Comprehensive research into policy mandates and the prevailing market landscape.</p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <CollapsibleSection title="1. Policy Mandates & Government Support" icon={Landmark} defaultOpen={true}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
                    <div>
                      <h5 className="font-bold text-[#003366] text-lg mb-3">EDB ITEd Strategy</h5>
                      <p className="text-sm leading-relaxed text-slate-600 mb-4">
                        The Education Bureau's current mandate transitions from basic digital literacy to <strong>AI Application and Ethics</strong>. The "Smart Campus" initiative encourages schools to adopt advanced automation to streamline both teaching and administration.
                      </p>
                      <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                        <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">Key Metric</span>
                        <p className="text-sm text-blue-900 mt-1">100% of HK secondary schools are expected to implement AI-related curriculum modules by 2025.</p>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-bold text-[#912424] text-lg mb-3">The HK$2 Billion QEF Funding</h5>
                      <p className="text-sm leading-relaxed text-slate-600 mb-4">
                        The Quality Education Fund (QEF) provides massive financial leverage for digital transformation. However, a systemic <strong>"Implementation Gap"</strong> exists: schools often possess the budget but lack the strategic expertise to spend it on anything beyond hardware.
                      </p>
                      <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-400">
                        <span className="text-xs font-bold text-red-700 uppercase tracking-widest">Strategic Insight</span>
                        <p className="text-sm text-red-900 mt-1">Consultancy services are now a recognized and fundable category under QEF "E-Learning" priority themes, presenting an opportunity to secure up to $500k in bespoke project funding.</p>
                      </div>
                    </div>
                  </div>
                </CollapsibleSection>

                <CollapsibleSection title="2. Competitive Analysis: Market Leaders vs. Bespoke Needs" icon={TrendingUp}>
                  <div className="space-y-6 py-4">
                    <p className="text-slate-700">Current market leaders offer rigid, standardized software that fails to meet the specific requirements of St. Paul's College:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
                        <h6 className="font-bold text-[#003366] mb-2">Global Tech Giants (MS/Google)</h6>
                        <p className="text-xs text-slate-500 italic">"The Infrastructure Provider"</p>
                        <p className="text-sm mt-3 text-slate-600">Provide licenses (Copilot/Gemini) but lack the pedagogical translation needed for HKDSE-specific marking and lesson workflows.</p>
                      </div>
                      <div className="p-5 border border-slate-200 rounded-xl bg-slate-50">
                        <h6 className="font-bold text-[#912424] mb-2">Local SaaS Vendors (EdChat/LMS)</h6>
                        <p className="text-xs text-slate-500 italic">"The Locked-In Vendor"</p>
                        <p className="text-sm mt-3 text-slate-600">Offer pre-built apps that force the school to adapt its traditions to the software's architecture, rather than vice-versa.</p>
                      </div>
                    </div>
                  </div>
                </CollapsibleSection>

                <CollapsibleSection title="3. The Opportunity for Expert Strategic Consultancy" icon={Lightbulb}>
                  <div className="bg-[#003366]/5 p-6 rounded-xl border-2 border-[#003366]/10">
                    <p className="text-slate-700 leading-relaxed italic">
                      "Schools are currently tool-rich but implementation-poor. The highest-value intervention is a consultancy that bridges the gap between horizontal AI platforms and classroom-specific outcomes."
                    </p>
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#003366]">Phase-Based</div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-widest">Roadmap</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#003366]">Expert-Led</div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-widest">Training</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-[#003366]">Bespoke</div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-widest">Development</div>
                      </div>
                    </div>
                  </div>
                </CollapsibleSection>
              </div>
            </div>
          )}

          {/* TAB 2: GAP ANALYSIS */}
          {activeTab === 'gap' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-10 border-l-8 border-[#003366] pl-6 py-2">
                <h3 className="text-3xl font-bold text-[#912424] mb-2 tracking-tight">The Institutional Gap</h3>
                <p className="text-slate-500 text-lg">Why standard software fails a tradition of excellence.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                <div className="bg-white p-8 border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-red-50 text-[#912424] rounded-2xl flex items-center justify-center mb-6">
                    <Users size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg mb-3">Teacher Capacity & ROI</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Change fatigue is real. Teachers need seamless integration that immediately reduces workload. The true ROI of AI lies in automating repetitive tasks—like initial draft grading and lesson plan generation—freeing up educators.
                  </p>
                </div>
                <div className="bg-white p-8 border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-blue-50 text-[#003366] rounded-2xl flex items-center justify-center mb-6">
                    <ShieldCheck size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg mb-3">Data Security & Privacy</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Elite institutions require uncompromising data sovereignty. Public AI models train on user data. St. Paul's requires a "Walled Garden" where student data stays private and safe from training loops.
                  </p>
                </div>
                <div className="bg-white p-8 border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-amber-50 text-[#C5A059] rounded-2xl flex items-center justify-center mb-6">
                    <Briefcase size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg mb-3">Alumni & Industry Synergy</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Leveraging global enterprise expertise (e.g., tech integration at Citi) bridges the gap between traditional schooling and modern industry expectations, ensuring students utilize tools aligned with top-tier environments.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#003366] to-[#001a33] text-white p-10 rounded-3xl relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-12 opacity-5">
                   <Building size={300} />
                </div>
                <div className="relative z-10 max-w-2xl">
                  <h4 className="text-2xl font-bold mb-6 text-[#C5A059]">The Strategy: Human-Centric Orchestration</h4>
                  <p className="text-lg leading-relaxed mb-6">
                    My consultancy prioritizes <strong>Human Capital</strong>. We empower St. Paul's staff to become master orchestrators of AI, utilizing bespoke training derived from high-level corporate frameworks.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: STRATEGIC CASE (New Integration) */}
          {activeTab === 'strategic' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-10 border-l-8 border-[#912424] pl-6 py-2">
                <h3 className="text-3xl font-bold text-[#003366] mb-2 tracking-tight">The Value Proposition</h3>
                <p className="text-slate-500 text-lg">Why Invest Over the Free Tier? The Case for Institutional Sovereignty.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7">
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    The primary distinction for St. Paul's College is <strong>Institutional Sovereignty</strong>. While the free tier is suitable for personal use, it fundamentally lacks the data protection, ecosystem integration, and administrative controls required for an academic environment.
                  </p>

                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm mb-6">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#003366]">Feature Group</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Gemini (Free)</th>
                          <th className="px-6 py-4 text-xs font-bold text-[#912424] uppercase tracking-widest">Gemini Education</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        <tr>
                          <td className="px-6 py-4 font-bold text-slate-800">Data Privacy</td>
                          <td className="px-6 py-4 text-slate-500">Models trained on prompts</td>
                          <td className="px-6 py-4 font-semibold text-emerald-700 bg-emerald-50/50 flex items-center gap-2"><Lock size={16}/> No Model Training</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 font-bold text-slate-800">Workspace Ecosystem</td>
                          <td className="px-6 py-4 text-slate-500">Web App Only</td>
                          <td className="px-6 py-4 text-slate-700">Embedded in Docs, Slides, Sheets, Gmail</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 font-bold text-slate-800">Admin Controls</td>
                          <td className="px-6 py-4 text-slate-500">None</td>
                          <td className="px-6 py-4 text-slate-700">OU-based access management</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 font-bold text-slate-800">Privacy Protection</td>
                          <td className="px-6 py-4 text-slate-500">Consumer Terms</td>
                          <td className="px-6 py-4 text-slate-700">GDPR / PDPO (HK) Ready</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="p-6 border border-slate-200 rounded-xl bg-white border-l-4 border-l-[#912424] shadow-sm">
                    <h4 className="font-bold text-[#003366] text-lg mb-2">Student Benefits ({'>'}18 / Form 6)</h4>
                    <p className="text-sm text-slate-600 mb-4">Provides a secure, school-sanctioned AI interface. Prevents academic misconduct through transparent institutional logs and policy controls.</p>
                    <ul className="text-sm space-y-2 text-slate-600">
                      <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#912424]" /> Guided research assistance</li>
                      <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#912424]" /> Advanced coding support (Python/C++)</li>
                      <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#912424]" /> Writing feedback without plagiarism</li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-xl bg-[#003366] text-white shadow-md">
                    <h4 className="font-bold text-white text-lg mb-2">Faculty Benefits</h4>
                    <p className="text-sm text-blue-100 mb-4">Dramatically reduces administrative burden, allowing teachers to focus entirely on student engagement and pedagogy.</p>
                    <div className="grid grid-cols-2 gap-2 text-[10px] uppercase font-bold tracking-widest">
                      <div className="p-3 bg-white/10 rounded-lg text-center border border-white/5">Lesson Planning</div>
                      <div className="p-3 bg-white/10 rounded-lg text-center border border-white/5">Rubric Generation</div>
                      <div className="p-3 bg-white/10 rounded-lg text-center border border-white/5">Email Drafting</div>
                      <div className="p-3 bg-white/10 rounded-lg text-center border border-white/5">Data Analysis</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PROPOSAL */}
          {activeTab === 'proposal' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
               <div className="mb-10 border-l-8 border-[#C5A059] pl-6 py-2">
                <h3 className="text-3xl font-bold text-[#003366] mb-2 tracking-tight">Consultancy Framework</h3>
                <p className="text-slate-500 text-lg">A structured methodology for transforming St. Paul's College.</p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-col md:flex-row gap-8 p-8 border-2 border-slate-100 rounded-2xl bg-white shadow-sm hover:border-[#912424]/30 transition-all">
                  <div className="md:w-1/3">
                    <div className="inline-block px-3 py-1 bg-[#912424] text-white text-[10px] font-bold tracking-widest uppercase rounded mb-4">Phase I</div>
                    <h4 className="text-xl font-bold text-[#003366]">Pedagogical AI Literacy</h4>
                    <p className="text-sm text-slate-500 mt-3 leading-relaxed">Upskilling faculty to use horizontal AI as a primary teaching assistant to reduce burnout and administrative drag.</p>
                  </div>
                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-red-100 text-[#912424] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Advanced Prompt Engineering for DSE Grading</span></div>
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-red-100 text-[#912424] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Lesson Plan Generation & SCA Automation</span></div>
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-red-100 text-[#912424] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Administrative Relief via AI Workflows</span></div>
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-red-100 text-[#912424] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Identifying Department AI Champions</span></div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-8 p-8 border-2 border-slate-100 rounded-2xl bg-white shadow-sm hover:border-[#003366]/30 transition-all">
                  <div className="md:w-1/3">
                    <div className="inline-block px-3 py-1 bg-[#003366] text-white text-[10px] font-bold tracking-widest uppercase rounded mb-4">Phase II</div>
                    <h4 className="text-xl font-bold text-[#003366]">Custom Digital Architecture</h4>
                    <p className="text-sm text-slate-500 mt-3 leading-relaxed">Developing school-specific tools using Natural Language Programming environments.</p>
                  </div>
                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-blue-100 text-[#003366] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Proprietary "St. Paul's" Curriculum Chatbots</span></div>
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-blue-100 text-[#003366] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Internal Formative Assessment Dashboards</span></div>
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-blue-100 text-[#003366] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Custom Web-Apps for STEM Education</span></div>
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-blue-100 text-[#003366] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Integration with Existing LMS Frameworks</span></div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-8 p-8 border-2 border-slate-100 rounded-2xl bg-white shadow-sm hover:border-[#C5A059]/30 transition-all">
                  <div className="md:w-1/3">
                    <div className="inline-block px-3 py-1 bg-[#C5A059] text-white text-[10px] font-bold tracking-widest uppercase rounded mb-4">Phase III</div>
                    <h4 className="text-xl font-bold text-[#003366]">Institutional Integrity</h4>
                    <p className="text-sm text-slate-500 mt-3 leading-relaxed">Formalizing policies and future-proofing the student body against academic dishonesty.</p>
                  </div>
                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-amber-100 text-[#C5A059] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Institutional AI Ethics Charter Drafting</span></div>
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-amber-100 text-[#C5A059] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Academic Assessment Policy Revisions</span></div>
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-amber-100 text-[#C5A059] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Parental Seminars on AI Safety & Careers</span></div>
                    <div className="flex gap-3 items-start"><div className="p-1 rounded-full bg-amber-100 text-[#C5A059] mt-1"><ChevronRight size={14} /></div><span className="text-sm text-slate-700">Student AI Ambassadors Program Setup</span></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: TIMELINE & ACTION PLAN */}
          {activeTab === 'timeline' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
               <div className="mb-8 border-l-8 border-[#003366] pl-6 py-2 flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-bold text-[#003366] mb-2 tracking-tight">Timeline & Action Plan</h3>
                  <p className="text-slate-500 text-lg">Detailed phased rollout prioritizing capability adoption over rapid software deployment.</p>
                </div>
              </div>

              <div className="space-y-4">
                <CollapsibleSection title="Month 1: Sandbox Pilot & Infrastructure" icon={Database} defaultOpen={true} rightBadge="Setup Phase">
                  <div className="mb-4 text-sm text-slate-700 font-semibold bg-blue-50 p-3 rounded-lg border-l-4 border-blue-600">
                    Focus: Establish secure infrastructure, register licenses, and onboard pilot groups.
                  </div>
                  <ul className="space-y-3 mt-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-green-600 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 text-sm">Action: Setup Google Education Workspace</span>
                        <p className="text-sm text-slate-600">Register SPC for Education licenses; architect the "Walled Garden" permissions to secure data.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-green-600 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 text-sm">Action: Pilot Group Selection</span>
                        <p className="text-sm text-slate-600">Identify two distinct pilot groups: Admin Staff (for workflow automation) and Teaching Staff (for curriculum planning).</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-green-600 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 text-sm">Deliverable: Initial Sandbox Workshop</span>
                        <p className="text-sm text-slate-600">Conduct first intensive training for the 10-person pilot group. Establish initial baselines.</p>
                      </div>
                    </li>
                  </ul>
                  <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between text-xs text-slate-500 font-medium">
                    <span>10 Premium Licenses ($375/yr) = $3,750 HKD Annual Block</span>
                    <span>Setup & Initial Workshop Fee: $10,000 HKD</span>
                  </div>
                </CollapsibleSection>

                <CollapsibleSection title="Month 2: Department Champions" icon={Users} rightBadge="Expansion Phase">
                  <div className="mb-4 text-sm text-slate-700 font-semibold bg-amber-50 p-3 rounded-lg border-l-4 border-[#C5A059]">
                    Focus: Expand access to department heads to build prompt libraries and internal SOPs.
                  </div>
                  <ul className="space-y-3 mt-4">
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-[#C5A059] mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 text-sm">Action: Develop Prompt Libraries</span>
                        <p className="text-sm text-slate-600">Pilot group codifies successful AI workflows specific to St. Paul's curriculum standards into a shared internal directory.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-[#C5A059] mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 text-sm">Deliverable: Capacity Workshop II</span>
                        <p className="text-sm text-slate-600">Train new 15 department champions (total 25 active licenses). Focus shifts to peer-to-peer mentoring.</p>
                      </div>
                    </li>
                  </ul>
                  <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between text-xs text-slate-500 font-medium">
                    <span>25 Premium Licenses ($375/yr) = $9,375 HKD Annual Block</span>
                    <span>Workshop Fee: $5,000 HKD</span>
                  </div>
                </CollapsibleSection>

                <CollapsibleSection title="Months 3-4: Faculty Integration" icon={TrendingUp} rightBadge="Rollout Phase">
                  <div className="mb-4 text-sm text-slate-700 font-semibold bg-slate-100 p-3 rounded-lg border-l-4 border-slate-500">
                    Focus: Broad rollout to early-adopter faculty and establishing IT steering framework.
                  </div>
                  <ul className="space-y-3 mt-4">
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-slate-500 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 text-sm">Action: IT Steering & Assessment Policy</span>
                        <p className="text-sm text-slate-600">Formulate and draft revised academic integrity policies for student AI usage ahead of full deployment.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-slate-500 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 text-sm">Deliverable: Capacity Workshop III</span>
                        <p className="text-sm text-slate-600">Onboarding an additional 25 faculty members (total 50 active licenses) across 2 months.</p>
                      </div>
                    </li>
                  </ul>
                  <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between text-xs text-slate-500 font-medium">
                    <span>50 Premium Licenses ($375/yr) = $18,750 HKD Annual Block</span>
                    <span>Workshop Fee: $10,000 HKD</span>
                  </div>
                </CollapsibleSection>

                <CollapsibleSection title="Months 5-6: Full Deployment & Handover" icon={CheckCircle} rightBadge="Completion Phase">
                  <div className="mb-4 text-sm text-slate-700 font-semibold bg-green-50 p-3 rounded-lg border-l-4 border-green-600">
                    Focus: 100% staff utilization, KPI reporting, and self-sustaining handover.
                  </div>
                  <ul className="space-y-3 mt-4">
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-green-600 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 text-sm">Action: QEF Reporting Framework</span>
                        <p className="text-sm text-slate-600">Compile usage metrics, ROI data, and efficiency case studies for comprehensive QEF compliance and audit.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-green-600 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 text-sm">Deliverable: Final Workshop & Handover</span>
                        <p className="text-sm text-slate-600">All 100 staff onboarded. Institutional AI playbook formalized and delivered to Administration.</p>
                      </div>
                    </li>
                  </ul>
                  <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between text-xs text-slate-500 font-medium">
                    <span>100 Premium Licenses ($375/yr) = $37,500 HKD Annual Run-Rate</span>
                    <span>QEF Reporting / Handover Fee: $10,000 HKD</span>
                  </div>
                </CollapsibleSection>
              </div>
            </div>
          )}

          {/* TAB 6: ACQUISITION GUIDE (New Integration) */}
          {activeTab === 'acquisition' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-10 border-l-8 border-[#003366] pl-6 py-2">
                <h3 className="text-3xl font-bold text-[#003366] mb-2 tracking-tight">Step-by-Step Acquisition Guide</h3>
                <p className="text-slate-500 text-lg">Clear procedural steps for IT administration and governance procurement.</p>
              </div>

              <div className="max-w-4xl mx-auto py-8">
                <div className="relative space-y-8">
                  {/* Vertical Line */}
                  <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-px bg-slate-200 -translate-x-1/2 hidden md:block"></div>

                  {/* Step 1 */}
                  <div className="relative flex flex-col md:flex-row items-center md:justify-between group">
                    <div className="md:w-[45%] mb-4 md:mb-0 bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-[#912424] transition-colors z-10 relative">
                      <h4 className="font-bold text-[#003366] text-lg">1. Domain Verification</h4>
                      <p className="text-sm text-slate-600 mt-2">Log into the Google Admin Console. Verify that <strong>stpauls.edu.hk</strong> is currently in the 'Education Fundamentals' tier. Any upgrade requires this verified foundation.</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#003366] text-white font-bold text-lg flex items-center justify-center z-10 shadow-lg hidden md:flex border-4 border-white">1</div>
                    <div className="md:w-[45%]"></div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative flex flex-col md:flex-row items-center md:justify-between group">
                    <div className="md:w-[45%] order-last md:order-first"></div>
                    <div className="w-10 h-10 rounded-full bg-[#003366] text-white font-bold text-lg flex items-center justify-center z-10 shadow-lg hidden md:flex border-4 border-white">2</div>
                    <div className="md:w-[45%] mb-4 md:mb-0 bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-[#912424] transition-colors z-10 relative">
                      <h4 className="font-bold text-[#003366] text-lg">2. Tier Selection</h4>
                      <p className="text-sm text-slate-600 mt-2">Choose between <strong>Standard ($156/yr)</strong> and <strong>Premium ($375/yr)</strong>. We recommend Premium for staff due to advanced DLP, security features, and higher usage limits.</p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative flex flex-col md:flex-row items-center md:justify-between group">
                    <div className="md:w-[45%] mb-4 md:mb-0 bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-[#912424] transition-colors z-10 relative">
                      <h4 className="font-bold text-[#003366] text-lg">3. Partner Engagement</h4>
                      <p className="text-sm text-slate-600 mt-2">Contact local HK partners (e.g., Master Concept). Request a <strong>Pro-Forma Invoice in HKD</strong>. This simplifies school accounting and QEF auditing compared to direct USD billing.</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#003366] text-white font-bold text-lg flex items-center justify-center z-10 shadow-lg hidden md:flex border-4 border-white">3</div>
                    <div className="md:w-[45%]"></div>
                  </div>

                  {/* Step 4 */}
                  <div className="relative flex flex-col md:flex-row items-center md:justify-between group">
                    <div className="md:w-[45%] order-last md:order-first"></div>
                    <div className="w-10 h-10 rounded-full bg-[#912424] text-white font-bold text-lg flex items-center justify-center z-10 shadow-lg hidden md:flex border-4 border-white">4</div>
                    <div className="md:w-[45%] mb-4 md:mb-0 bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-[#003366] transition-colors z-10 relative">
                      <h4 className="font-bold text-[#912424] text-lg">4. OU Assignment & Rollout</h4>
                      <p className="text-sm text-slate-600 mt-2">Once purchased, assign licenses via <em>Directory {">"} Users</em> in Google Admin. Ensure licenses are strictly assigned to Staff / Users {">"}18 years old per policy.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: RESOURCES & COST */}
          {activeTab === 'resources' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-10 border-l-8 border-green-600 pl-6 py-2">
                <h3 className="text-3xl font-bold text-[#003366] mb-2 tracking-tight">Resources & Cost Analysis</h3>
                <p className="text-slate-500 text-lg">Financial breakdown realigned with accurate HKD unit pricing for optimal QEF funding utilization.</p>
              </div>

              {/* License Strategy Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8">
                <h4 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
                  <ShieldCheck className="text-green-600" /> Proposed License Architecture
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-5 rounded-xl border-l-4 border-[#003366] shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-xl font-bold text-[#003366]">100 Premium Licenses</div>
                      <span className="bg-blue-100 text-[#003366] text-xs font-bold px-2 py-1 rounded">$375 HKD / yr</span>
                    </div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Teachers, Staff & IT Lab</div>
                    <p className="text-sm text-slate-600">Enterprise-grade generative AI with strict data privacy walls. Required for curriculum development and automated grading.</p>
                  </div>
                  <div className="bg-white p-5 rounded-xl border-l-4 border-slate-300 shadow-sm opacity-90">
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-xl font-bold text-slate-700">1,200 Free Licenses</div>
                      <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded">Free Tier</span>
                    </div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Student Body</div>
                    <p className="text-sm text-slate-600">Standard Google Workspace for Education Fundamentals. Safe-search enabled, foundation cloud tools, no premium generative AI cost incurred.</p>
                  </div>
                </div>
              </div>

              {/* Cost Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#003366] text-white">
                      <th className="p-4 text-sm font-semibold">Deliverable / Item</th>
                      <th className="p-4 text-sm font-semibold">Category</th>
                      <th className="p-4 text-sm font-semibold text-right">Cost (HKD)</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {/* Consultancy Fees */}
                    <tr className="border-b border-slate-100 bg-amber-50/30">
                      <td className="p-4">
                        <span className="font-bold text-slate-800 block">Strategy Formulation & Roadmap</span>
                        <span className="text-xs text-slate-500">Vendor negotiation & high-level design based on corporate enterprise expertise.</span>
                      </td>
                      <td className="p-4 text-sm text-slate-600">Pro-Bono</td>
                      <td className="p-4 text-right font-bold text-green-600">Valued @ $40,000</td>
                    </tr>
                    
                    <tr className="border-b border-slate-100">
                      <td className="p-4">
                        <span className="font-bold text-slate-800 block">Initial Setup & IT Architecture</span>
                        <span className="text-xs text-slate-500">Walled garden configuration and Month 1 pilot sandbox setup.</span>
                      </td>
                      <td className="p-4 text-sm text-slate-600">Implementation</td>
                      <td className="p-4 text-right text-slate-800">$10,000</td>
                    </tr>

                    <tr className="border-b border-slate-100">
                      <td className="p-4">
                        <span className="font-bold text-slate-800 block">Capacity Building Workshops (x3)</span>
                        <span className="text-xs text-slate-500">Expert-led training rolling out across Months 2 to 4.</span>
                      </td>
                      <td className="p-4 text-sm text-slate-600">Consultancy</td>
                      <td className="p-4 text-right text-slate-800">$15,000</td>
                    </tr>

                    <tr className="border-b border-slate-100">
                      <td className="p-4">
                        <span className="font-bold text-slate-800 block">QEF / KPI Reporting & Handover</span>
                        <span className="text-xs text-slate-500">Implementation analytics and compliance documentation in Month 6.</span>
                      </td>
                      <td className="p-4 text-sm text-slate-600">Consultancy</td>
                      <td className="p-4 text-right text-slate-800">$10,000</td>
                    </tr>
                    
                    {/* Software Licenses - Updated Pricing */}
                    <tr className="border-b border-slate-100">
                      <td className="p-4">
                        <span className="font-bold text-slate-800 block">Gemini Education Premium (100 Staff Licenses)</span>
                        <span className="text-xs text-slate-500">100 Users @ $375 HKD / year (Annual Upfront).</span>
                      </td>
                      <td className="p-4 text-sm text-slate-600">SaaS (12 Months)</td>
                      <td className="p-4 text-right text-slate-800">$37,500</td>
                    </tr>

                    {/* Total */}
                    <tr className="bg-slate-50 border-b-2 border-slate-200">
                      <td className="p-4 font-bold text-[#003366] text-right" colSpan="2">Phase 1 Total Implementation Budget (QEF Claimable):</td>
                      <td className="p-4 text-right font-bold text-xl text-[#912424]">$72,500</td>
                    </tr>

                    {/* Optional */}
                    <tr className="bg-slate-50/50">
                      <td className="p-4 border-l-4 border-[#C5A059]">
                        <span className="font-bold text-slate-800 block">Custom AI Education Web-App</span>
                        <span className="text-xs text-slate-500">Optional Phase II bespoke development for STEM / Internal Tools.</span>
                      </td>
                      <td className="p-4 text-sm text-slate-600 italic">Optional Add-on</td>
                      <td className="p-4 text-right text-slate-500 italic">+$40,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 8: BUDGET MODELER (New Integration) */}
          {activeTab === 'calculator' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-10 border-l-8 border-[#C5A059] pl-6 py-2">
                <h3 className="text-3xl font-bold text-[#003366] mb-2 tracking-tight">Interactive Budget Modeler</h3>
                <p className="text-slate-500 text-lg">Calculate scaling license costs based on Tier and headcount requirements.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Controls Area */}
                <div>
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-10 relative">
                    {/* Tier Selection */}
                    <div className="flex space-x-4">
                      <button 
                        onClick={() => setCalcTier('std')} 
                        className={`flex-1 py-3 px-4 rounded-xl border-2 font-bold text-xs uppercase tracking-widest transition-all ${calcTier === 'std' ? 'border-[#912424] text-[#912424] bg-red-50' : 'border-slate-200 text-slate-400 hover:border-slate-300'}`}
                      >
                        Education Std<br/><span className="text-[10px] opacity-70 font-normal">($156/yr)</span>
                      </button>
                      <button 
                        onClick={() => setCalcTier('prm')} 
                        className={`flex-1 py-3 px-4 rounded-xl border-2 font-bold text-xs uppercase tracking-widest transition-all ${calcTier === 'prm' ? 'border-[#003366] text-[#003366] bg-blue-50' : 'border-slate-200 text-slate-400 hover:border-slate-300'}`}
                      >
                        Education Prm<br/><span className="text-[10px] opacity-70 font-normal">($375/yr)</span>
                      </button>
                    </div>

                    {/* Sliders */}
                    <div className="space-y-8">
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <label className="text-sm font-bold text-[#003366]">Faculty / Staff Licenses</label>
                          <span className="text-2xl font-bold text-[#003366]">{staffCount}</span>
                        </div>
                        <input 
                          type="range" min="0" max="250" value={staffCount} 
                          onChange={(e) => setStaffCount(parseInt(e.target.value))}
                          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#003366]" 
                        />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <label className="text-sm font-bold text-[#912424]">Student Licenses (Form 6 / 18+)</label>
                          <span className="text-2xl font-bold text-[#912424]">{studentCount}</span>
                        </div>
                        <input 
                          type="range" min="0" max="500" value={studentCount} 
                          onChange={(e) => setStudentCount(parseInt(e.target.value))}
                          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#912424]" 
                        />
                      </div>
                    </div>

                    <div className="pt-8 border-t border-slate-100">
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Estimated Annual License Budget</p>
                          <h4 className="text-5xl font-bold text-[#003366]">
                            ${((staffCount * PRICING[calcTier]) + (studentCount * PRICING[calcTier])).toLocaleString()}
                          </h4>
                        </div>
                        <div className="text-right">
                          <p className="text-slate-400 text-[10px] italic">Based on ~${PRICING[calcTier]} HKD/year<br/>standard market rate.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visualization Area */}
                <div className="space-y-6">
                  <div className="bg-slate-50 p-10 rounded-2xl border border-slate-200 flex flex-col items-center justify-center min-h-[300px] shadow-inner">
                    <h4 className="text-center font-bold text-[#003366] mb-8 uppercase tracking-widest text-xs">Expenditure Distribution</h4>
                    <DonutChart 
                      staffCost={staffCount * PRICING[calcTier]} 
                      studentCost={studentCount * PRICING[calcTier]} 
                    />
                    <div className="flex gap-6 mt-8">
                      <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#003366]"></div><span className="text-xs font-semibold text-slate-600">Staff Allocation</span></div>
                      <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#912424]"></div><span className="text-xs font-semibold text-slate-600">Student Allocation</span></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Est. Monthly Cost</span>
                      <span className="text-2xl font-bold text-[#003366]">
                        ${Math.round(((staffCount * PRICING[calcTier]) + (studentCount * PRICING[calcTier])) / 12).toLocaleString()}
                      </span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Est. Cost Per Day</span>
                      <span className="text-2xl font-bold text-[#003366]">
                        ${Math.round(((staffCount * PRICING[calcTier]) + (studentCount * PRICING[calcTier])) / 365).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>

        {/* Executive Footer */}
        <footer className="mt-12 pb-12 flex flex-col md:flex-row justify-between items-center px-4 gap-6 opacity-80">
          <div className="flex items-center gap-4 text-slate-500">
            <Landmark size={20} />
            <span className="text-xs font-semibold uppercase tracking-widest">St. Paul's College AI Strategy | 2024</span>
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            REF: CONSULTANCY_PROPOSAL_SPC_V4.0 (INTEGRATED)
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;