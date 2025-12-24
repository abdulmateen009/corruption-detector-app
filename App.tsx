
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Link } from 'react-router-dom';
import { Shield, LayoutDashboard, FilePlus, LogOut, ChevronRight, User as UserIcon, LogIn, Lock, Menu, X, Info, CheckCircle, Search } from 'lucide-react';
import { User, CorruptionReport, IncidentType } from './types';
import Dashboard from './components/Dashboard';
import ReportWizard from './components/ReportWizard';
import AdminPanel from './components/AdminPanel';

const MOCK_REPORTER: User = {
  id: 'user_123',
  role: 'Reporter',
  email: 'john.doe@example.com',
  isAuthenticated: true,
};

const MOCK_ADMIN: User = {
  id: 'admin_123',
  role: 'Investigator',
  email: 'investigator@integritywatch.gov',
  isAuthenticated: true,
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (role: 'Reporter' | 'Investigator') => {
    setCurrentUser(role === 'Reporter' ? MOCK_REPORTER : MOCK_ADMIN);
    navigate('/dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/');
  };

  const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
    <Link
      to={to}
      onClick={() => setIsMobileMenuOpen(false)}
      className="flex items-center gap-3 px-4 py-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors font-medium"
    >
      <Icon size={20} />
      <span>{label}</span>
    </Link>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-indigo-100 shadow-lg">
                  <Shield size={24} />
                </div>
                <span className="text-xl font-bold font-heading tracking-tight text-slate-800">IntegrityWatch</span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {currentUser ? (
                <>
                  <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                  <NavItem to="/new-report" icon={FilePlus} label="New Report" />
                  {currentUser.role === 'Investigator' && (
                    <NavItem to="/admin" icon={Search} label="Investigator Panel" />
                  )}
                  <div className="h-8 w-[1px] bg-slate-200 mx-2" />
                  <div className="flex items-center gap-3 text-sm">
                    <div className="text-right">
                      <p className="font-semibold text-slate-900 leading-none">{currentUser.email.split('@')[0]}</p>
                      <p className="text-xs text-slate-500">{currentUser.role}</p>
                    </div>
                    <button 
                      onClick={handleLogout}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                    >
                      <LogOut size={20} />
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <button onClick={() => handleLogin('Reporter')} className="text-slate-600 font-medium px-4 py-2 hover:text-indigo-600">
                    Sign In
                  </button>
                  <Link to="/new-report" className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2">
                    Submit Anonymous Report
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 py-4 px-4 space-y-2 animate-in slide-in-from-top duration-300">
            {currentUser ? (
              <>
                <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                <NavItem to="/new-report" icon={FilePlus} label="New Report" />
                {currentUser.role === 'Investigator' && <NavItem to="/admin" icon={Search} label="Admin" />}
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg">
                  <LogOut size={20} />
                  <span>Log Out</span>
                </button>
              </>
            ) : (
              <div className="space-y-3">
                <button onClick={() => handleLogin('Reporter')} className="w-full flex items-center gap-3 px-4 py-2 text-slate-600">
                  <LogIn size={20} />
                  <span>Sign In</span>
                </button>
                <Link to="/new-report" onClick={() => setIsMobileMenuOpen(false)} className="w-full block text-center bg-indigo-600 text-white py-3 rounded-lg font-semibold">
                  Submit Report
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 bg-slate-50">
        <Routes>
          <Route path="/" element={<LandingPage onLogin={handleLogin} />} />
          <Route path="/dashboard" element={<Dashboard user={currentUser} />} />
          <Route path="/new-report" element={<ReportWizard user={currentUser} />} />
          <Route path="/admin" element={<AdminPanel user={currentUser} />} />
        </Routes>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
              <Shield className="text-indigo-500" />
              <span className="text-white font-bold text-xl font-heading">IntegrityWatch</span>
            </div>
            <p className="text-sm">Empowering transparency and accountability through secure, ethical AI analysis.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Privacy & Legal</h4>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:text-white">Anonymity Protocol</a></li>
              <li><a href="#" className="hover:text-white">Data Encryption</a></li>
              <li><a href="#" className="hover:text-white">Terms of Use</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="text-sm space-y-2">
              <li>Secure Hotline: +1 (800) INTEGRITY</li>
              <li>Encrypted Portal: integrity-watch.onion</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          © 2024 IntegrityWatch. All reports are end-to-end encrypted. No IP addresses are logged for anonymous submissions.
        </div>
      </footer>
    </div>
  );
};

const LandingPage = ({ onLogin }: { onLogin: any }) => (
  <div className="relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24 flex flex-col items-center text-center relative z-10">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold mb-6 animate-bounce">
        <Lock size={14} />
        Secured by 256-bit Encryption
      </div>
      <h1 className="text-5xl md:text-7xl font-bold font-heading text-slate-900 mb-6 tracking-tight">
        Expose Corruption.<br/><span className="text-indigo-600">Protect the Public.</span>
      </h1>
      <p className="text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
        IntegrityWatch uses advanced AI to analyze reporting patterns, ensuring every claim is vetted with precision while maintaining 100% whistleblower anonymity.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <Link to="/new-report" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all">
          Submit Anonymous Report
        </Link>
        <button onClick={() => onLogin('Investigator')} className="bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:border-indigo-600 hover:text-indigo-600 transition-all">
          Investigator Portal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
        {[
          { icon: Shield, title: "Zero Trace", desc: "No IP logs, no metadata tracking. Your identity remains yours." },
          { icon: Search, title: "AI Analysis", desc: "Advanced pattern matching identifies high-priority systemic corruption." },
          { icon: CheckCircle, title: "Verified Action", desc: "Every high-risk score triggers an automatic internal investigation." }
        ].map((feat, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
              <feat.icon size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
            <p className="text-slate-600 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
    {/* Decorative background blur */}
    <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[120px] -z-10 opacity-50"></div>
    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[120px] -z-10 opacity-50"></div>
  </div>
);

export default App;
