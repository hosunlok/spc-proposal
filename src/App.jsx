import React, { useState } from 'react';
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
  Database
} from 'lucide-react';

// Add: import local badge image (place the PNG at ./assets/school_badge.png)
import badge from './assets/school_badge.png';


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
  const [activeTab, setActiveTab] = useState('proposal');

  return (
    <div className="min-h-screen bg-[#f4f6f8] text-slate-800 font-sans p-4 md:p-8 selection:bg-[#912424]/20">
      <div className="max-w-6xl mx-auto">
        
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
                A strategic consultative framework designed to align global AI advancements with the academic rigor, tradition, and administrative excellence of St. Paul's College.
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex bg-[#003366] text-white p-2 gap-2 overflow-x-auto">
            {[
              { id: 'research', icon: PieChart, label: 'HK Ecosystem' },
              { id: 'gap', icon: Target, label: 'Gap Analysis' },
              { id: 'proposal', icon: FileText, label: 'Proposal' },
              { id: 'timeline', icon: Calendar, label: 'Action Plan' },
              { id: 'resources', icon: DollarSign, label: 'Resources & Cost' }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-white text-[#003366] shadow-md scale-[1.02]' : 'text-blue-100 hover:bg-white/10'}`}
              >
                <tab.icon size={18} /> {tab.label}
              </button>
            ))}
          </nav>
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

          {/* TAB 3: PROPOSAL */}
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

          {/* TAB 4: TIMELINE & ACTION PLAN */}
          {activeTab === 'timeline' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
               <div className="mb-8 border-l-8 border-[#003366] pl-6 py-2 flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-bold text-[#003366] mb-2 tracking-tight">Timeline & Action Plan</h3>
                  <p className="text-slate-500 text-lg">Detailed phased rollout with a focus on immediate execution.</p>
                </div>
              </div>

              <div className="space-y-4">
                <CollapsibleSection title="Month 1: Sandbox Pilot & Infrastructure" icon={Database} defaultOpen={true} rightBadge="$12,400 HKD">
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
                  <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between text-xs text-slate-500">
                    <span>10 Licenses @ $240/mo ($2,400)</span>
                    <span>Setup & Initial Workshop Fee: $10,000</span>
                  </div>
                </CollapsibleSection>

                <CollapsibleSection title="Month 2: Department Champions" icon={Users} rightBadge="$11,000 HKD">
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
                  <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between text-xs text-slate-500">
                    <span>25 Licenses @ $240/mo ($6,000)</span>
                    <span>Workshop Fee: $5,000</span>
                  </div>
                </CollapsibleSection>

                <CollapsibleSection title="Months 3-4: Faculty Integration" icon={TrendingUp} rightBadge="$34,000 HKD">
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
                  <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between text-xs text-slate-500">
                    <span>50 Licenses x 2 months ($24,000)</span>
                    <span>Workshop Fee: $10,000</span>
                  </div>
                </CollapsibleSection>

                <CollapsibleSection title="Months 5-6: Full Deployment & Handover" icon={CheckCircle} rightBadge="$58,000 HKD">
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
                  <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between text-xs text-slate-500">
                    <span>100 Licenses x 2 months ($48,000)</span>
                    <span>QEF Reporting / Handover Fee: $10,000</span>
                  </div>
                </CollapsibleSection>
              </div>
            </div>
          )}

          {/* TAB 5: RESOURCES & COST */}
          {activeTab === 'resources' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-10 border-l-8 border-green-600 pl-6 py-2">
                <h3 className="text-3xl font-bold text-[#003366] mb-2 tracking-tight">Resources & Cost Analysis</h3>
                <p className="text-slate-500 text-lg">Financial breakdown tailored for QEF funding optimization.</p>
              </div>

              {/* License Strategy Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8">
                <h4 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
                  <ShieldCheck className="text-green-600" /> Proposed License Architecture
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-4 rounded-xl border-l-4 border-[#003366] shadow-sm">
                    <div className="text-xl font-bold text-[#003366] mb-1">100 Premium Licenses</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Teachers, Staff & IT Lab</div>
                    <p className="text-sm text-slate-600">Enterprise-grade generative AI with strict data privacy walls. Required for curriculum development and automated grading. Costs estimated at $240 HKD per user/month.</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border-l-4 border-slate-300 shadow-sm opacity-90">
                    <div className="text-xl font-bold text-slate-700 mb-1">1,200 Free Licenses</div>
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
                    
                    {/* Software Licenses */}
                    <tr className="border-b border-slate-100">
                      <td className="p-4">
                        <span className="font-bold text-slate-800 block">Gemini Enterprise Licenses (Scaled Rollout)</span>
                        <span className="text-xs text-slate-500">M1: $2.4k | M2: $6k | M3-4: $24k | M5-6: $48k</span>
                      </td>
                      <td className="p-4 text-sm text-slate-600">SaaS (6 Months)</td>
                      <td className="p-4 text-right text-slate-800">$80,400</td>
                    </tr>

                    {/* Total */}
                    <tr className="bg-slate-50 border-b-2 border-slate-200">
                      <td className="p-4 font-bold text-[#003366] text-right" colSpan="2">6-Month Baseline Total:</td>
                      <td className="p-4 text-right font-bold text-xl text-[#912424]">$115,400</td>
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

        </main>

        {/* Executive Footer */}
        <footer className="mt-12 pb-12 flex flex-col md:flex-row justify-between items-center px-4 gap-6 opacity-80">
          <div className="flex items-center gap-4 text-slate-500">
            <Landmark size={20} />
            <span className="text-xs font-semibold uppercase tracking-widest">St. Paul's College AI Strategy | 2024</span>
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            REF: CONSULTANCY_PROPOSAL_SPC_V3.3
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;