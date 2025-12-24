
import React, { useState, useEffect, useMemo } from 'react';
import { 
  HashRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation, 
  Navigate 
} from 'react-router-dom';
import { 
  Bell, 
  LogOut, 
  Calculator, 
  MessageCircle, 
  Menu, 
  X, 
  AlertTriangle,
  Search,
  User,
  MoreVertical
} from 'lucide-react';
import { NAVIGATION, APP_NAME, MOCK_VEHICLES, MOCK_DRIVERS } from './constants';
import { voiceService } from './services/VoiceService';

// Import Pages
import Dashboard from './pages/Dashboard';
import Fleet from './pages/Fleet';
import Drivers from './pages/Drivers';
import Finance from './pages/Finance';
import Maintenance from './pages/Maintenance';
import Trips from './pages/Trips';
import Settings from './pages/Settings';
import Reports from './pages/Reports';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showCalculator, setShowCalculator] = useState(false);
  const [calcInput, setCalcInput] = useState('');
  const [calcResult, setCalcResult] = useState('0');

  // Trigger initial voice greeting
  useEffect(() => {
    voiceService.announce("Bienvenue sur votre plateforme de gestion de taxi.");
  }, []);

  const handleCalc = (val: string) => {
    if (val === '=') {
      try {
        // eslint-disable-next-line no-eval
        setCalcResult(eval(calcInput).toString());
      } catch {
        setCalcResult('Error');
      }
    } else if (val === 'C') {
      setCalcInput('');
      setCalcResult('0');
    } else {
      setCalcInput(prev => prev + val);
    }
  };

  return (
    <Router>
      <div className="flex h-screen bg-slate-50 overflow-hidden">
        {/* Sidebar */}
        <aside 
          className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 transition-all duration-300 ease-in-out flex flex-col h-full z-30`}
        >
          <div className="p-4 flex items-center justify-between">
            <div className={`font-bold text-white transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden text-xs'}`}>
              <span className="text-blue-500">MBS</span> GESTION
            </div>
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-slate-400 hover:text-white p-1"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <nav className="flex-1 mt-6 px-2 space-y-1 overflow-y-auto">
            {NAVIGATION.map((item) => (
              <NavLink 
                key={item.path} 
                item={item} 
                isCollapsed={!isSidebarOpen} 
              />
            ))}
          </nav>

          <div className="p-4 border-t border-slate-800">
            <button className="flex items-center text-slate-400 hover:text-red-400 transition-colors w-full px-2 py-2">
              <LogOut size={20} />
              {isSidebarOpen && <span className="ml-3 font-medium">Déconnexion</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Header */}
          <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-20">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-slate-800 hidden md:block">
                {APP_NAME}
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setShowCalculator(!showCalculator)}
                className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative"
                title="Calculatrice"
              >
                <Calculator size={20} />
              </button>
              
              <a 
                href="https://wa.me/242061234567" 
                target="_blank" 
                rel="noreferrer"
                className="p-2 text-green-600 hover:bg-green-50 rounded-full"
                title="WhatsApp Support"
              >
                <MessageCircle size={20} />
              </a>

              <div className="relative group">
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full alert-pulse"></span>
                </button>
              </div>

              <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-slate-900 leading-none">Super Admin</p>
                  <p className="text-xs text-slate-500 mt-1">Starmel B.</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                  SB
                </div>
              </div>
            </div>
          </header>

          {/* Page Body */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50 relative">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/fleet" element={<Fleet />} />
              <Route path="/drivers" element={<Drivers />} />
              <Route path="/finance" element={<Finance />} />
              <Route path="/maintenance" element={<Maintenance />} />
              <Route path="/trips" element={<Trips />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>

            {/* Calculator Floating Modal */}
            {showCalculator && (
              <div className="fixed bottom-20 right-8 w-64 bg-white shadow-2xl rounded-xl border border-slate-200 overflow-hidden z-50">
                <div className="bg-slate-800 p-3 text-white flex justify-between items-center">
                  <span className="text-sm font-bold flex items-center gap-2">
                    <Calculator size={14} /> Calculatrice
                  </span>
                  <button onClick={() => setShowCalculator(false)}><X size={16} /></button>
                </div>
                <div className="p-3 bg-slate-50 text-right">
                  <div className="text-xs text-slate-400 h-4">{calcInput || '0'}</div>
                  <div className="text-2xl font-bold text-slate-900">{calcResult}</div>
                </div>
                <div className="grid grid-cols-4 gap-1 p-2 bg-white">
                  {['7','8','9','/','4','5','6','*','1','2','3','-','C','0','=','+'].map(btn => (
                    <button 
                      key={btn}
                      onClick={() => handleCalc(btn)}
                      className={`p-3 text-sm font-semibold rounded-lg transition-colors ${
                        ['/','*','-','+','='].includes(btn) ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' : 
                        btn === 'C' ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {btn}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </Router>
  );
};

// Helper components
const NavLink: React.FC<{ item: any, isCollapsed: boolean }> = ({ item, isCollapsed }) => {
  const location = useLocation();
  const isActive = location.pathname.includes(item.path);

  return (
    <Link
      to={item.path}
      className={`
        flex items-center px-3 py-3 rounded-lg transition-all duration-200
        ${isActive 
          ? 'bg-blue-600 text-white' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
        ${isCollapsed ? 'justify-center' : ''}
      `}
      title={isCollapsed ? item.name : ''}
    >
      <div className="shrink-0">{item.icon}</div>
      {!isCollapsed && <span className="ml-3 font-medium">{item.name}</span>}
    </Link>
  );
};

export default App;
