import React, { useState } from 'react';
import { 
  ChevronDown,
  ChevronRight,
  Landmark, 
  TrendingUp, 
  Cpu, 
  ShieldCheck,
  BookOpen,
  PieChart,
  Users,
  Target,
  FileText,
  Building,
  Lightbulb
} from 'lucide-react';

// Add: import local badge image (place the PNG at ./assets/school_badge.png)
import badge from './assets/school_badge.png';

const CollapsibleSection = ({ title, children, icon: Icon, defaultOpen = false }) => {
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
        <ChevronDown className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={20} />
      </button>
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 pt-0 border-t border-slate-100 text-slate-600 leading-relaxed bg-slate-50/50">
          {children}
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState('research');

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
          <nav className="flex bg-[#003366] text-white p-3 gap-3 overflow-x-auto">
            {[
              { id: 'research', icon: PieChart, label: 'HK Market & Ecosystem' },
              { id: 'gap', icon: Target, label: 'Institutional Gap Analysis' },
              { id: 'proposal', icon: FileText, label: 'Consultancy Proposal' }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-3 py-4 px-6 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-white text-[#003366] shadow-md scale-[1.02]' : 'text-blue-100 hover:bg-white/10'}`}
              >
                <tab.icon size={20} /> {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content Area */}
        <main className="bg-white rounded-b-2xl shadow-xl border border-slate-200 border-t-0 p-6 md:p-10 min-h-[700px]">
          
          {/* TAB 1: RESEARCH */}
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
                        <p className="text-sm text-red-900 mt-1">Consultancy services are now a recognized and fundable category under QEF "E-Learning" priority themes.</p>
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
                <p className="text-slate-500 text-lg">Why standardization fails a tradition of excellence.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                <div className="bg-white p-8 border border-slate-200 rounded-2xl shadow-sm">
                  <div className="w-14 h-14 bg-red-50 text-[#912424] rounded-2xl flex items-center justify-center mb-6">
                    <Target size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg mb-3">Academic Rigor</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">Standard AI apps struggle with the nuanced marking rubrics of St. Paul's advanced English and Liberal Studies curricula.</p>
                </div>
                <div className="bg-white p-8 border border-slate-200 rounded-2xl shadow-sm">
                  <div className="w-14 h-14 bg-blue-50 text-[#003366] rounded-2xl flex items-center justify-center mb-6">
                    <ShieldCheck size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg mb-3">Data Security</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">External SaaS platforms pose data sovereignty risks. Elite schools require locally controlled, private AI workflows.</p>
                </div>
                <div className="bg-white p-8 border border-slate-200 rounded-2xl shadow-sm">
                  <div className="w-14 h-14 bg-amber-50 text-[#C5A059] rounded-2xl flex items-center justify-center mb-6">
                    <Users size={28} />
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg mb-3">Change Fatigue</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">Teachers need seamless integration, not "another login." AI must reduce workload, not add to it.</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#003366] to-[#001a33] text-white p-10 rounded-3xl relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-12 opacity-5">
                   <Building size={300} />
                </div>
                <div className="relative z-10 max-w-2xl">
                  <h4 className="text-2xl font-bold mb-6 text-[#C5A059]">The Strategy: Human-Centric Orchestration</h4>
                  <p className="text-lg leading-relaxed mb-6">
                    My consultancy prioritizes <strong>Human Capital</strong> over recurring software fees. We empower St. Paul's staff to become master orchestrators of AI.
                  </p>
                  <p className="text-base text-blue-100/80 leading-relaxed">
                    By leveraging <strong>Natural Language Programming</strong> (AI-assisted rapid development), we build custom internal tools that conform to your standards—not the other way around.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PROPOSAL */}
          {activeTab === 'proposal' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
               <div className="mb-10 border-l-8 border-[#C5A059] pl-6 py-2">
                <h3 className="text-3xl font-bold text-[#003366] mb-2 tracking-tight">Implementation Roadmap</h3>
                <p className="text-slate-500 text-lg">A structured framework for St. Paul's College transformation.</p>
              </div>

              <div className="space-y-8">
                
                {/* Phase 1 */}
                <div className="flex flex-col md:flex-row gap-8 p-8 border-2 border-slate-100 rounded-2xl bg-white shadow-sm relative group hover:border-[#912424]/30 transition-all">
                  <div className="md:w-1/3">
                    <div className="inline-block px-3 py-1 bg-[#912424] text-white text-[10px] font-bold tracking-widest uppercase rounded mb-4">Phase I</div>
                    <h4 className="text-xl font-bold text-[#003366]">Pedagogical AI Literacy</h4>
                    <p className="text-sm text-slate-500 mt-3 leading-relaxed">Upskilling faculty to use horizontal AI as a primary teaching assistant.</p>
                  </div>
                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex gap-3 items-start">
                      <div className="p-1 rounded-full bg-red-100 text-[#912424] mt-1"><ChevronRight size={14} /></div>
                      <span className="text-sm text-slate-700 italic">Advanced Prompt Engineering for DSE Grading</span>
                    </div>
                    <div className="flex gap-3 items-start">
                      <div className="p-1 rounded-full bg-red-100 text-[#912424] mt-1"><ChevronRight size={14} /></div>
                      <span className="text-sm text-slate-700 italic">Lesson Plan Generation & SCA Automation</span>
                    </div>
                    <div className="flex gap-3 items-start">
                      <div className="p-1 rounded-full bg-red-100 text-[#912424] mt-1"><ChevronRight size={14} /></div>
                      <span className="text-sm text-slate-700 italic">Administrative Relief via AI Workflows</span>
                    </div>
                  </div>
                </div>

                {/* Phase 2 */}
                <div className="flex flex-col md:flex-row gap-8 p-8 border-2 border-slate-100 rounded-2xl bg-white shadow-sm relative group hover:border-[#003366]/30 transition-all">
                  <div className="md:w-1/3">
                    <div className="inline-block px-3 py-1 bg-[#003366] text-white text-[10px] font-bold tracking-widest uppercase rounded mb-4">Phase II</div>
                    <h4 className="text-xl font-bold text-[#003366]">Custom Digital Architecture</h4>
                    <p className="text-sm text-slate-500 mt-3 leading-relaxed">Developing school-specific tools using Natural Language Programming environments.</p>
                  </div>
                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex gap-3 items-start">
                      <div className="p-1 rounded-full bg-blue-100 text-[#003366] mt-1"><ChevronRight size={14} /></div>
                      <span className="text-sm text-slate-700 italic">Proprietary "St. Paul's" Curriculum Chatbots</span>
                    </div>
                    <div className="flex gap-3 items-start">
                      <div className="p-1 rounded-full bg-blue-100 text-[#003366] mt-1"><ChevronRight size={14} /></div>
                      <span className="text-sm text-slate-700 italic">Internal Formative Assessment Dashboards</span>
                    </div>
                    <div className="flex gap-3 items-start">
                      <div className="p-1 rounded-full bg-blue-100 text-[#003366] mt-1"><ChevronRight size={14} /></div>
                      <span className="text-sm text-slate-700 italic">Rapid App Prototyping for STEM Competitions</span>
                    </div>
                  </div>
                </div>

                {/* Phase 3 */}
                <div className="flex flex-col md:flex-row gap-8 p-8 border-2 border-slate-100 rounded-2xl bg-white shadow-sm relative group hover:border-[#C5A059]/30 transition-all">
                  <div className="md:w-1/3">
                    <div className="inline-block px-3 py-1 bg-[#C5A059] text-white text-[10px] font-bold tracking-widest uppercase rounded mb-4">Phase III</div>
                    <h4 className="text-xl font-bold text-[#003366]">Institutional Integrity</h4>
                    <p className="text-sm text-slate-500 mt-3 leading-relaxed">Formalizing policies and future-proofing the student body.</p>
                  </div>
                  <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex gap-3 items-start">
                      <div className="p-1 rounded-full bg-amber-100 text-[#C5A059] mt-1"><ChevronRight size={14} /></div>
                      <span className="text-sm text-slate-700 italic">Institutional AI Ethics & Academic Integrity Charter</span>
                    </div>
                    <div className="flex gap-3 items-start">
                      <div className="p-1 rounded-full bg-amber-100 text-[#C5A059] mt-1"><ChevronRight size={14} /></div>
                      <span className="text-sm text-slate-700 italic">Parental Seminars on AI Safety & Careers</span>
                    </div>
                    <div className="flex gap-3 items-start">
                      <div className="p-1 rounded-full bg-amber-100 text-[#C5A059] mt-1"><ChevronRight size={14} /></div>
                      <span className="text-sm text-slate-700 italic">Computational Logic Curriculum Design</span>
                    </div>
                  </div>
                </div>

              </div>
              
              <div className="mt-12 text-center">
                <button className="bg-[#912424] hover:bg-[#7a1e1e] text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-2xl shadow-red-900/20 flex items-center gap-3 mx-auto">
                  <FileText size={24} />
                  GENERATE EXECUTIVE BRIEF
                </button>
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
            REF: CONSULTANCY_PROPOSAL_SPC_V2.0
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;