import { useState, useEffect, useMemo } from 'react';
import { 
  Rocket, 
  Cpu, 
  Brain, 
  BookOpen, 
  Terminal, 
  CheckCircle2, 
  Circle, 
  Trophy, 
  ArrowRight, 
  Lock, 
  Unlock, 
  HelpCircle, 
  RefreshCw, 
  Layers, 
  Sparkles, 
  Filter, 
  ExternalLink, 
  Zap, 
  Wrench, 
  Compass, 
  ChevronDown, 
  ChevronRight, 
  Check, 
  Copy, 
  BookOpenCheck,
  AlertCircle,
  ShieldAlert,
  Scale,
  FileCheck,
  GitPullRequest
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CURRICULUM, TOOLS, Phase, Project, QuizQuestion, SubTopic, Tool } from './data/curriculum';

import { CareerPaths } from './components/CareerPaths';
import 'katex/dist/katex.min.css';
import { BlockMath } from 'react-katex';

export default function App() {
  const [activeView, setActiveView] = useState<'roadmap' | 'careers'>('roadmap');
  
  // --- Persistent State Initialization ---
  const [completedTopics, setCompletedTopics] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ar_completed_topics');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [completedProjects, setCompletedProjects] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ar_completed_projects');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [completedQuizzes, setCompletedQuizzes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ar_completed_quizzes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activePhaseId, setActivePhaseId] = useState<string>(() => {
    return 'phase-1';
  });

  const [activeTab, setActiveTab] = useState<'syllabus' | 'project' | 'quiz' | 'resources'>('syllabus');
  
  // Quiz active answers: { [questionId: string]: number }
  const [quizSelections, setQuizSelections] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});

  // Tool explorer filter
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Copy code feedback
  const [copiedFilename, setCopiedFilename] = useState<string | null>(null);

  // Expandable topics state: { [topicId: string]: boolean }
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({
    'p1_calc': true // default open first topic
  });

  // Gemini Live Search State
  const [topicUpdates, setTopicUpdates] = useState<Record<string, { loading: boolean, text?: string, error?: string }>>({});

  const fetchTopicUpdate = async (topicId: string, topicName: string, topicDescription: string) => {
    if (topicUpdates[topicId]?.text || topicUpdates[topicId]?.loading) return;

    setTopicUpdates(prev => ({ ...prev, [topicId]: { loading: true } }));
    try {
      const response = await fetch('/api/topic-updates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicName, topicDescription })
      });
      const data = await response.json();
      if (response.ok) {
        setTopicUpdates(prev => ({ ...prev, [topicId]: { loading: false, text: data.result } }));
      } else {
        setTopicUpdates(prev => ({ ...prev, [topicId]: { loading: false, error: data.error || 'Failed to fetch' } }));
      }
    } catch (error) {
      setTopicUpdates(prev => ({ ...prev, [topicId]: { loading: false, error: 'Network error' } }));
    }
  };

  // Project BOM checklist state: { [materialName: string]: boolean }
  const [checkedMaterials, setCheckedMaterials] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('ar_checked_materials');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Custom AI Project state
  const [customProjects, setCustomProjects] = useState<Record<string, Project>>(() => {
    try {
      const saved = localStorage.getItem('ar_custom_projects');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [isGeneratingProject, setIsGeneratingProject] = useState(false);
  const [projectInstructions, setProjectInstructions] = useState('');
  const [showProjectGenerator, setShowProjectGenerator] = useState(false);

  // Generate Custom AI Project
  const handleGenerateProject = async (phaseId: string, phaseTitle: string) => {
    if (!projectInstructions.trim()) {
      alert("Please enter some instructions for the project.");
      return;
    }
    
    setIsGeneratingProject(true);
    try {
      const mainElement = document.querySelector('main');
      const innerText = document.body.innerText.substring(0, 5000);
      const domStructure = mainElement ? mainElement.innerHTML.substring(0, 5000) : '';
      const pageContext = `TEXT:\n${innerText}\n\nDOM:\n${domStructure}`;
      
      const response = await fetch('/api/generate-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phaseTitle, userInstructions: projectInstructions, pageContext })
      });
      const data = await response.json();
      if (response.ok && data.project) {
        setCustomProjects(prev => ({
          ...prev,
          [phaseId]: data.project
        }));
        setShowProjectGenerator(false);
        setProjectInstructions('');
      } else {
        alert("Failed to generate project: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      alert("Network error while generating project.");
    } finally {
      setIsGeneratingProject(false);
    }
  };

  // --- Save to LocalStorage on changes ---
  useEffect(() => {
    localStorage.setItem('ar_completed_topics', JSON.stringify(completedTopics));
  }, [completedTopics]);

  useEffect(() => {
    localStorage.setItem('ar_completed_projects', JSON.stringify(completedProjects));
  }, [completedProjects]);

  useEffect(() => {
    localStorage.setItem('ar_completed_quizzes', JSON.stringify(completedQuizzes));
  }, [completedQuizzes]);

  useEffect(() => {
    localStorage.setItem('ar_checked_materials', JSON.stringify(checkedMaterials));
  }, [checkedMaterials]);

  useEffect(() => {
    localStorage.setItem('ar_custom_projects', JSON.stringify(customProjects));
  }, [customProjects]);

  // --- Calculations for Progress ---
  const activePhase = useMemo(() => {
    return CURRICULUM.find(p => p.id === activePhaseId) || CURRICULUM[0];
  }, [activePhaseId]);

  const totalTopicsCount = useMemo(() => {
    return CURRICULUM.reduce((sum, phase) => {
      return sum + phase.sections.reduce((sectSum, sect) => sectSum + sect.topics.length, 0);
    }, 0);
  }, []);

  const overallProgressPercentage = useMemo(() => {
    const totalItems = totalTopicsCount + CURRICULUM.length + CURRICULUM.length; // topics + projects + quizzes
    const completedItems = completedTopics.length + completedProjects.length + completedQuizzes.length;
    return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  }, [completedTopics, completedProjects, completedQuizzes, totalTopicsCount]);

  // Calculate phase-specific progress
  const phaseProgress = useMemo(() => {
    const result: Record<string, { topics: number; totalTopics: number; project: boolean; quiz: boolean; percentage: number }> = {};
    
    CURRICULUM.forEach(phase => {
      let totalPTopics = 0;
      let completedPTopics = 0;
      
      phase.sections.forEach(sect => {
        sect.topics.forEach(t => {
          totalPTopics++;
          if (completedTopics.includes(t.id)) {
            completedPTopics++;
          }
        });
      });
      
      const projectDone = completedProjects.includes(phase.project.id);
      const quizDone = completedQuizzes.includes(phase.id);
      
      const totalUnits = totalPTopics + 2; // topics + 1 project + 1 quiz
      const completedUnits = completedPTopics + (projectDone ? 1 : 0) + (quizDone ? 1 : 0);
      const percentage = Math.round((completedUnits / totalUnits) * 100);

      result[phase.id] = {
        topics: completedPTopics,
        totalTopics: totalPTopics,
        project: projectDone,
        quiz: quizDone,
        percentage
      };
    });

    return result;
  }, [completedTopics, completedProjects, completedQuizzes]);

  // Reset Progress function
  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset your entire learning progress? This cannot be undone.')) {
      setCompletedTopics([]);
      setCompletedProjects([]);
      setCompletedQuizzes([]);
      setCheckedMaterials({});
      setQuizSelections({});
      setQuizSubmitted({});
      setSelectedToolId(null);
      setSearchQuery('');
      localStorage.removeItem('ar_completed_topics');
      localStorage.removeItem('ar_completed_projects');
      localStorage.removeItem('ar_completed_quizzes');
      localStorage.removeItem('ar_checked_materials');
    }
  };

  // Toggle topic completion
  const handleToggleTopic = (topicId: string) => {
    setCompletedTopics(prev => 
      prev.includes(topicId) ? prev.filter(id => id !== topicId) : [...prev, topicId]
    );
  };

  // Toggle project completion
  const handleToggleProject = (projectId: string) => {
    setCompletedProjects(prev => 
      prev.includes(projectId) ? prev.filter(id => id !== projectId) : [...prev, projectId]
    );
  };

  // Toggle single material checkbox
  const handleToggleMaterial = (matName: string) => {
    setCheckedMaterials(prev => ({
      ...prev,
      [matName]: !prev[matName]
    }));
  };

  // Toggle topic expansion
  const toggleTopicExpand = (topicId: string) => {
    setExpandedTopics(prev => ({
      ...prev,
      [topicId]: !prev[topicId]
    }));
  };

  // Handle quiz selection
  const handleSelectQuizOption = (questionId: string, optionIndex: number) => {
    if (quizSubmitted[activePhaseId]) return; // locked once submitted
    setQuizSelections(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  // Handle submit quiz
  const handleSubmitQuiz = (phaseId: string) => {
    const phase = CURRICULUM.find(p => p.id === phaseId);
    if (!phase) return;

    // Check if all questions are answered
    const unanswered = phase.quizzes.some(q => quizSelections[q.id] === undefined);
    if (unanswered) {
      alert('Please answer all questions before submitting the assessment.');
      return;
    }

    setQuizSubmitted(prev => ({
      ...prev,
      [phaseId]: true
    }));

    // Check if score is perfect
    const correctCount = phase.quizzes.reduce((sum, q) => {
      return sum + (quizSelections[q.id] === q.correctIndex ? 1 : 0);
    }, 0);

    if (correctCount === phase.quizzes.length) {
      if (!completedQuizzes.includes(phaseId)) {
        setCompletedQuizzes(prev => [...prev, phaseId]);
      }
    }
  };

  // Retry quiz
  const handleRetryQuiz = (phaseId: string) => {
    const phase = CURRICULUM.find(p => p.id === phaseId);
    if (!phase) return;

    setQuizSubmitted(prev => ({
      ...prev,
      [phaseId]: false
    }));

    // Clear answers for this phase
    setQuizSelections(prev => {
      const next = { ...prev };
      phase.quizzes.forEach(q => {
        delete next[q.id];
      });
      return next;
    });

    // Remove from completed if perfect was previously recorded
    setCompletedQuizzes(prev => prev.filter(id => id !== phaseId));
  };

  // Code copy helper
  const handleCopyCode = (filename: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedFilename(filename);
    setTimeout(() => {
      setCopiedFilename(null);
    }, 2000);
  };

  // --- Dynamic cross-reference logic ---
  // Returns true if a specific sub-topic or project is associated with the selected tool
  const isItemAssociatedWithTool = (itemId: string, toolId: string | null) => {
    if (!toolId) return true;
    
    // Manual mapping indicating tool usage across sub-topics
    const mapping: Record<string, string[]> = {
      // Phase 1
      'p1_calc': ['matlab'],
      'p1_linalg': ['matlab'],
      'p1_ode': ['matlab'],
      'p1_stochastic': ['matlab'],
      'p1_mechanics': ['matlab'],
      'p1_thermo': ['matlab'],
      'p1_em': ['arduino'],
      'p1_circuits': ['arduino'],
      'p1_fluids': ['matlab'],
      'p1_cpp_py': ['arduino', 'pytorch'],
      'proj-1': ['arduino', 'matlab'],
      // Phase 2
      'p2_stm32': ['stm32'],
      'p2_sensors': ['stm32'],
      'p2_protocols': ['stm32'],
      'p2_actuators': ['stm32'],
      'p2_pid': ['matlab', 'stm32'],
      'p2_dynamics': ['matlab'],
      'p2_rtos': ['stm32'],
      'p2_testing': ['stm32'],
      'proj-2': ['stm32', 'matlab'],
      // Phase 3
      'p3_ros2': ['ros2'],
      'p3_cpp_ros': ['ros2'],
      'p3_gazebo': ['gazebo', 'ros2'],
      'p3_neural_nets': ['pytorch'],
      'p3_edge_ai': ['pytorch'],
      'p3_cyber_security': ['ros2'],
      'p3_planning': ['ros2'],
      'p3_avoidance': ['ros2'],
      'proj-3': ['px4', 'ros2', 'pytorch'],
      // Phase 4
      'p4_gnc': ['px4'],
      'p4_propulsion': ['matlab'],
      'p4_flight_ops': ['px4', 'ros2', 'gazebo'],
      'p4_orbit': ['matlab'],
      'p4_boids': ['ros2', 'gazebo'],
      'p4_marl': ['pytorch'],
      'proj-4': ['ros2', 'gazebo', 'px4']
    };

    return mapping[itemId]?.includes(toolId) || false;
  };

  // Render highlighted search term helper
  const highlightText = (text: string, search: string) => {
    if (!search.trim()) return text;
    const regex = new RegExp(`(${search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) => 
      regex.test(part) ? <mark key={i} className="bg-yellow-100 text-yellow-900 rounded-xs px-0.5 font-semibold">{part}</mark> : part
    );
  };

  // Filter sections & topics based on search and selected tool
  const filteredSections = useMemo(() => {
    return activePhase.sections.map(section => {
      const filteredTopics = section.topics.filter(topic => {
        const matchesSearch = 
          topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          topic.details.toLowerCase().includes(searchQuery.toLowerCase());
          
        const matchesTool = selectedToolId ? isItemAssociatedWithTool(topic.id, selectedToolId) : true;
        
        return matchesSearch && matchesTool;
      });

      return {
        ...section,
        topics: filteredTopics
      };
    }).filter(section => section.topics.length > 0);
  }, [activePhase, searchQuery, selectedToolId]);

  const currentProject = customProjects[activePhase.id] || activePhase.project;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased">
      
      {/* 1. TOP HEADER & TELEMETRY PROGRESS PANEL */}
      <header className="bg-slate-900 text-white border-b border-slate-800 shadow-xl relative overflow-hidden">
        {/* Decorative Grid Line Accents */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
        
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            
            {/* Title Block */}
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/10">
                <Rocket className="h-7 w-7 text-white animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase font-display bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    Syllabus Architect v2.5
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight font-display mt-1 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  AeroRobo Pathfinder
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 font-sans mt-1">
                  Complete Robotic &amp; Aerospace Engineering Interactive Curriculum Roadmap
                </p>
              </div>
            </div>

            {/* Overall Progress Telemetry */}
            <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl p-4 border border-slate-800 flex items-center gap-5 md:min-w-[340px] shadow-inner">
              
              {/* Radial Circle */}
              <div className="relative h-16 w-16 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-800"
                    strokeWidth="3"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-cyan-400 transition-all duration-500 ease-out"
                    strokeDasharray={`${overallProgressPercentage}, 100`}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold font-display text-white">{overallProgressPercentage}%</span>
                </div>
              </div>

              {/* Progress metrics */}
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-display flex justify-between">
                  <span>Overall Telemetry</span>
                  <button 
                    onClick={handleResetProgress}
                    className="text-rose-400 hover:text-rose-300 flex items-center gap-1 transition-colors ml-2"
                    title="Reset entire progress"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span className="text-[10px]">Reset</span>
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <div className="bg-slate-900/80 p-1.5 rounded-lg border border-slate-800 text-center">
                    <span className="block text-[10px] text-slate-500 font-display">Modules</span>
                    <span className="text-xs font-bold text-slate-200">{completedTopics.length}/{totalTopicsCount}</span>
                  </div>
                  <div className="bg-slate-900/80 p-1.5 rounded-lg border border-slate-800 text-center">
                    <span className="block text-[10px] text-slate-500 font-display">Projects</span>
                    <span className="text-xs font-bold text-slate-200">{completedProjects.length}/4</span>
                  </div>
                  <div className="bg-slate-900/80 p-1.5 rounded-lg border border-slate-800 text-center">
                    <span className="block text-[10px] text-slate-500 font-display">Quizzes</span>
                    <span className="text-xs font-bold text-slate-200">{completedQuizzes.length}/4</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* VIEW TABS */}
      <div className="bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveView('roadmap')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeView === 'roadmap'
                  ? 'border-cyan-500 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-700'
              }`}
            >
              Curriculum Roadmap
            </button>
            <button
              onClick={() => setActiveView('careers')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeView === 'careers'
                  ? 'border-cyan-500 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-700'
              }`}
            >
              Career Paths
            </button>
          </div>
        </div>
      </div>

      {activeView === 'roadmap' ? (
        <>
      {/* 2. RESPONSIVE VISUAL TIMELINE PATHWAY */}
      <section className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-30 overflow-x-auto scrollbar-thin">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center min-w-[760px] md:min-w-0 gap-4">
            
            {CURRICULUM.map((phase, idx) => {
              const isActive = phase.id === activePhaseId;
              const prog = phaseProgress[phase.id] || { percentage: 0 };
              const isLocked = idx > 0 && phaseProgress[CURRICULUM[idx - 1].id]?.percentage < 70; // Soft unlocking warning
              
              return (
                <div key={phase.id} className="flex-1 flex items-center last:flex-none">
                  {/* Dynamic Node Button */}
                  <button
                    onClick={() => {
                      setActivePhaseId(phase.id);
                      // Clear search and tool filters on phase switch to preserve clean state
                      setSelectedToolId(null);
                    }}
                    className={`flex items-center text-left p-3 rounded-2xl border transition-all duration-300 w-full relative ${
                      isActive 
                        ? 'bg-slate-900 border-slate-900 text-white shadow-md shadow-slate-900/10 scale-[1.02] z-10' 
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Avatar/Badge Circle */}
                      <div className={`h-10 w-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                        isActive 
                          ? 'bg-gradient-to-br from-cyan-400 to-indigo-500 text-white' 
                          : 'bg-slate-200 text-slate-700'
                      }`}>
                        {prog.quiz ? (
                          <Trophy className="h-5 w-5 text-amber-500 fill-amber-500" />
                        ) : (
                          <span>0{phase.num}</span>
                        )}
                      </div>

                      {/* Info lines */}
                      <div className="leading-tight">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[10px] uppercase tracking-wider font-bold font-display ${
                            isActive ? 'text-cyan-400' : 'text-slate-500'
                          }`}>
                            {phase.badge}
                          </span>
                          {isLocked && (
                            <span className="text-[10px] text-amber-500" title="Prerequisite not completed yet. Feel free to preview!">
                              ⚠️
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold font-display truncate max-w-[140px] lg:max-w-none">
                          {phase.title}
                        </h4>
                        
                        {/* Phase Micro-Progress Bar */}
                        <div className="flex items-center gap-2 mt-1">
                          <div className="h-1 w-20 bg-slate-300 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-300 ${isActive ? 'bg-cyan-400' : 'bg-slate-600'}`} 
                              style={{ width: `${prog.percentage}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-semibold">{prog.percentage}%</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Connecting Line (omit for last element) */}
                  {idx < CURRICULUM.length - 1 && (
                    <div className="hidden md:block flex-1 h-0.5 mx-2 bg-slate-200 relative">
                      <div 
                        className="absolute h-full left-0 bg-slate-400 transition-all duration-500"
                        style={{ width: `${phaseProgress[phase.id]?.percentage || 0}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* 3. CORE TWO-COLUMN INTERACTIVE WORKSPACE */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: ACTIVE PHASE DETAILED SIDEBAR (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Phase Summary Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs relative overflow-hidden">
            <div className={`absolute top-0 right-0 h-20 w-20 rounded-full translate-x-8 -translate-y-8 bg-gradient-to-br opacity-5`} />
            
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-display">
                Active Chapter
              </span>
              <span className="text-xs font-medium text-slate-400">
                0{activePhase.num} of 04
              </span>
            </div>

            <h2 className="text-xl font-bold tracking-tight text-slate-900 font-display mt-3">
              {activePhase.title}
            </h2>
            <p className="text-xs font-semibold text-slate-500 mt-1 font-sans flex items-center gap-1">
              <Compass className="h-3.5 w-3.5" />
              Est. Time: {activePhase.timeCommitment}
            </p>

            <p className="text-xs text-slate-600 mt-4 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-100">
              {activePhase.shortDescription}
            </p>

            <div className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-2 gap-4 text-center">
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Phase Progress</span>
                <span className="text-lg font-bold text-slate-800">
                  {phaseProgress[activePhase.id]?.percentage}%
                </span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Quiz Status</span>
                <span className={`text-xs font-bold mt-1 inline-flex items-center gap-1 ${
                  phaseProgress[activePhase.id]?.quiz ? 'text-emerald-600' : 'text-slate-500'
                }`}>
                  {phaseProgress[activePhase.id]?.quiz ? (
                    <>
                      <Trophy className="h-3 w-3 fill-emerald-100" /> Completed
                    </>
                  ) : 'Not Attempted'}
                </span>
              </div>
            </div>
          </div>

          {/* Dynamic Tab Selector Card */}
          <div className="bg-white rounded-3xl p-3 border border-slate-200 shadow-xs space-y-1">
            <span className="block px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Learning Modules
            </span>
            {[
              { id: 'syllabus', label: 'Interactive Syllabus', icon: BookOpen, count: activePhase.sections.reduce((acc, s) => acc + s.topics.length, 0), detail: 'Track conceptual topics' },
              { id: 'project', label: 'Hands-on Project', icon: Wrench, count: 1, detail: activePhase.project.title },
              { id: 'quiz', label: 'Knowledge Check', icon: Brain, count: activePhase.quizzes.length, detail: 'Unlock milestone badges' },
              { id: 'resources', label: 'Resource Directory', icon: BookOpenCheck, count: activePhase.resources.length, detail: 'Hand-picked learning links' }
            ].map(tab => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-left transition-all duration-200 ${
                    isActive 
                      ? 'bg-slate-900 text-white shadow-xs' 
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${isActive ? 'bg-slate-800' : 'bg-slate-100'}`}>
                      <IconComp className={`h-4.5 w-4.5 ${isActive ? 'text-cyan-400' : 'text-slate-600'}`} />
                    </div>
                    <div>
                      <span className="block text-sm font-semibold">{tab.label}</span>
                      <span className={`block text-[10px] truncate max-w-[180px] ${isActive ? 'text-slate-400' : 'text-slate-500'}`}>
                        {tab.detail}
                      </span>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-slate-800 text-cyan-400' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interdisciplinary Integration Filter Card */}
          <div className="bg-slate-900 text-slate-100 rounded-3xl p-6 border border-slate-800 shadow-lg relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute -left-12 -bottom-12 h-24 w-24 rounded-full bg-cyan-500/20 blur-2xl" />
            
            <div className="flex items-center gap-2 mb-3">
              <Layers className="h-4 w-4 text-cyan-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-display">
                Advanced Engineering Stack
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Robotics and aerospace rely on deep coordination. Click on a technology below to isolate and track the exact theoretical concepts, projects, and literature that require its usage.
            </p>

            <div className="flex flex-wrap gap-1.5 mt-4">
              {TOOLS.map(tool => {
                const isSelected = selectedToolId === tool.id;
                return (
                  <button
                    key={tool.id}
                    onClick={() => setSelectedToolId(isSelected ? null : tool.id)}
                    className={`text-xs px-2.5 py-1.5 rounded-xl font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-cyan-400 text-slate-950 font-bold shadow-md shadow-cyan-400/20 scale-105 border border-cyan-300' 
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-750 border border-slate-700'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${tool.logoColor}`} />
                    {tool.name}
                  </button>
                );
              })}
            </div>

            {selectedToolId && (
              <div className="mt-4 p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-[11px] text-slate-300">
                <div className="flex justify-between font-bold text-cyan-400 mb-1">
                  <span>Filtered Tool Details</span>
                  <button onClick={() => setSelectedToolId(null)} className="text-slate-500 hover:text-slate-300 underline font-normal">
                    Clear
                  </button>
                </div>
                {TOOLS.find(t => t.id === selectedToolId)?.description}
              </div>
            )}
          </div>

          {/* Critical Gaps Tracker Widget */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs relative overflow-hidden">
            <div className="absolute top-0 right-0 h-16 w-16 bg-rose-50 rounded-bl-full -mr-4 -mt-4 opacity-50" />
            <div className="flex items-center justify-between mb-4 relative">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-rose-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-rose-500 font-display">
                  Critical Gaps Tracker
                </span>
              </div>
            </div>
            
            <p className="text-[11px] text-slate-500 leading-relaxed mb-4 relative">
              Ensure you track these essential non-technical disciplines alongside your core modules.
            </p>
            
            <div className="space-y-3 relative">
              {[
                { id: 'p1_systems_eng', label: 'Systems Engineering', phase: 1, icon: GitPullRequest },
                { id: 'p2_sw_standards', label: 'Software Standards', phase: 2, icon: FileCheck },
                { id: 'p4_regulations', label: 'Aviation Regulations', phase: 4, icon: Scale },
                { id: 'p4_ethics', label: 'Defense AI Ethics', phase: 4, icon: ShieldAlert }
              ].map(gap => {
                const isCompleted = completedTopics.includes(gap.id);
                const Icon = gap.icon;
                return (
                  <div key={gap.id} className="flex flex-col gap-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg ${isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-500'}`}>
                          <Icon className="h-3 w-3" />
                        </div>
                        <span className={`text-xs font-semibold ${isCompleted ? 'text-slate-900' : 'text-slate-600'}`}>
                          {gap.label}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                        Phase {gap.phase}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pl-8">
                       <span className={`text-[10px] font-bold ${isCompleted ? 'text-emerald-500' : 'text-slate-400'}`}>
                         {isCompleted ? 'Completed' : 'Pending Review'}
                       </span>
                       {!isCompleted && (
                         <button 
                            onClick={() => handleToggleTopic(gap.id)}
                            className="text-[10px] font-bold text-cyan-600 hover:text-cyan-700 underline cursor-pointer transition-colors"
                         >
                           Mark Complete
                         </button>
                       )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DETAILED INTERACTIVE INTERFACE (8 Cols) */}
        <div className="lg:col-span-8">
          
          <AnimatePresence mode="wait">
            
            {/* 3A. DETAILED SYLLABUS GRID TAB */}
            {activeTab === 'syllabus' && (
              <motion.div
                key="syllabus-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                
                {/* Search & Search Stats Block */}
                <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <div className="relative w-full sm:w-auto flex-1 max-w-md">
                    <input
                      type="text"
                      placeholder="Search mathematical or physical terms in this phase..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full text-sm pl-4 pr-10 py-2.5 bg-slate-50 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 bg-slate-200 hover:bg-slate-300 rounded-full px-1.5 py-0.5 font-medium"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  <div className="text-xs text-slate-500 font-medium">
                    {selectedToolId && (
                      <span className="mr-3 bg-cyan-100 text-cyan-800 px-2 py-1 rounded-lg border border-cyan-200">
                        Tool Filter Active
                      </span>
                    )}
                    Showing {filteredSections.reduce((sum, s) => sum + s.topics.length, 0)} modules
                  </div>
                </div>

                {filteredSections.length === 0 ? (
                  <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs">
                    <AlertCircle className="h-10 w-10 text-slate-400 mx-auto mb-3" />
                    <h3 className="font-bold text-slate-700 text-lg">No Matching Core Concepts Found</h3>
                    <p className="text-slate-500 text-sm max-w-sm mx-auto mt-2">
                      Try clearing the active search term or the technology tool filter in the left panel to display more syllabus chapters.
                    </p>
                    <div className="mt-4 flex gap-3 justify-center">
                      {searchQuery && (
                        <button onClick={() => setSearchQuery('')} className="text-xs font-bold text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-200">
                          Reset Search
                        </button>
                      )}
                      {selectedToolId && (
                        <button onClick={() => setSelectedToolId(null)} className="text-xs font-bold text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-200">
                          Reset Tool Filter
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  filteredSections.map((section, idx) => (
                    <div key={section.title} className="space-y-4">
                      
                      {/* Section Ribbon Heading */}
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-slate-900" />
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 font-display">
                          {section.title}
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        {section.topics.map(topic => {
                          const isCompleted = completedTopics.includes(topic.id);
                          const isExpanded = !!expandedTopics[topic.id];
                          
                          return (
                            <div 
                              key={topic.id}
                              className={`bg-white rounded-3xl border transition-all duration-300 overflow-hidden shadow-xs hover:shadow-md ${
                                isCompleted ? 'border-emerald-200/80 bg-emerald-50/10' : 'border-slate-200'
                              }`}
                            >
                              
                              {/* Header Bar */}
                              <div className="p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4">
                                <div className="flex items-start sm:items-center gap-4 flex-1">
                                  {/* Progress Mark Box */}
                                  <button
                                    onClick={() => handleToggleTopic(topic.id)}
                                    className="mt-0.5 sm:mt-0 focus:outline-none flex-shrink-0 cursor-pointer"
                                    title={isCompleted ? 'Mark incomplete' : 'Mark as mastered'}
                                  >
                                    {isCompleted ? (
                                      <CheckCircle2 className="h-6 w-6 text-emerald-500 fill-emerald-100" />
                                    ) : (
                                      <Circle className="h-6 w-6 text-slate-300 hover:text-slate-400" />
                                    )}
                                  </button>

                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <h4 className="text-sm sm:text-base font-bold font-display text-slate-900 leading-tight">
                                        {highlightText(topic.title, searchQuery)}
                                      </h4>
                                      {topic.conceptKey && (
                                        <span className="text-[9px] font-bold uppercase tracking-widest bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200 font-mono">
                                          {topic.conceptKey}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                      {highlightText(topic.description, searchQuery)}
                                    </p>
                                  </div>
                                </div>

                                {/* Expand Toggle */}
                                <button
                                  onClick={() => toggleTopicExpand(topic.id)}
                                  className="p-1.5 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-slate-600 border border-slate-100 hover:border-slate-200 cursor-pointer"
                                >
                                  {isExpanded ? (
                                    <ChevronDown className="h-4.5 w-4.5" />
                                  ) : (
                                    <ChevronRight className="h-4.5 w-4.5" />
                                  )}
                                </button>
                              </div>

                              {/* Collapsible Deep Notes Panel */}
                              {isExpanded && (
                                <div className="bg-slate-50/60 p-4 sm:p-5 border-t border-slate-100 space-y-4">
                                  
                                  {/* Core Engineering Application Note */}
                                  <div className="text-xs text-slate-700 leading-relaxed">
                                    <span className="font-bold text-slate-900 block mb-1">Theoretical Deep Dive:</span>
                                    {highlightText(topic.details, searchQuery)}
                                  </div>

                                  {/* Render Formula Block if available */}
                                  {topic.formula && (
                                    <div className="bg-slate-950 text-slate-300 p-4 rounded-2xl border border-slate-800 font-mono text-xs flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-inner">
                                      <div className="flex-1 overflow-x-auto">
                                        <span className="text-[10px] text-slate-500 font-bold block mb-1 font-display uppercase tracking-widest">
                                          Governing Physical Equation
                                        </span>
                                        <div className="text-cyan-300 font-bold text-sm">
                                          <BlockMath math={topic.formula} />
                                        </div>
                                      </div>
                                      <span className="text-[10px] text-slate-500 border border-slate-800 px-2 py-0.5 rounded bg-slate-900 font-display whitespace-nowrap self-start md:self-center">
                                        Mathematical Model
                                      </span>
                                    </div>
                                  )}

                                  {/* Sub-modules and Prerequisites */}
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {topic.subModules && topic.subModules.length > 0 && (
                                      <div className="bg-slate-100/50 p-4 rounded-2xl border border-slate-200 text-xs">
                                        <span className="font-bold text-slate-900 block mb-2 uppercase tracking-wider text-[10px]">Sub-Modules</span>
                                        <ul className="list-disc list-inside space-y-1 text-slate-600">
                                          {topic.subModules.map((sub, i) => (
                                            <li key={i}>{sub}</li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}
                                    {topic.learningObjectives && topic.learningObjectives.length > 0 && (
                                      <div className="bg-slate-100/50 p-4 rounded-2xl border border-slate-200 text-xs">
                                        <span className="font-bold text-slate-900 block mb-2 uppercase tracking-wider text-[10px]">Learning Objectives</span>
                                        <ul className="list-disc list-inside space-y-1 text-slate-600">
                                          {topic.learningObjectives.map((obj, i) => (
                                            <li key={i}>{obj}</li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}
                                    {topic.prerequisites && (
                                      <div className="bg-slate-100/50 p-4 rounded-2xl border border-slate-200 text-xs">
                                        <span className="font-bold text-slate-900 block mb-2 uppercase tracking-wider text-[10px]">Prerequisites</span>
                                        {topic.prerequisites.length > 0 ? (
                                          <div className="flex flex-wrap gap-2">
                                            {topic.prerequisites.map((prereq, i) => {
                                              // Find topic name if prerequisite is an ID
                                              const prereqTopic = CURRICULUM.flatMap(p => p.sections).flatMap(s => s.topics).find(t => t.id === prereq);
                                              const displayName = prereqTopic ? prereqTopic.title : prereq;
                                              return (
                                                <span key={i} className="bg-white border border-slate-200 text-slate-600 px-2 py-1 rounded-md font-semibold text-[10px]">
                                                  {displayName}
                                                </span>
                                              );
                                            })}
                                          </div>
                                        ) : (
                                          <span className="text-slate-500 italic">None</span>
                                        )}
                                      </div>
                                    )}
                                    {topic.textbook && (
                                      <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100/50 text-xs col-span-1 md:col-span-2">
                                        <span className="font-bold text-blue-900 block mb-1 uppercase tracking-wider text-[10px]">Recommended Resource</span>
                                        <p className="text-blue-800 font-medium mb-2">{topic.textbook}</p>
                                        {topic.notes && (
                                          <p className="text-blue-700 italic border-l-2 border-blue-300 pl-2 mt-2">{topic.notes}</p>
                                        )}
                                      </div>
                                    )}
                                  </div>

                                  {/* Integration Connection Info */}
                                  <div className="bg-indigo-50/50 p-3 rounded-2xl border border-indigo-100/50 text-[11px] text-indigo-900 leading-relaxed flex items-start gap-2.5">
                                    <Sparkles className="h-4 w-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                                    <div>
                                      <span className="font-bold block text-indigo-950 mb-0.5">Interdisciplinary Synergy:</span>
                                      See how this ties to hardware or AI! Click the <span className="font-semibold text-indigo-950">Advanced Engineering Stack</span> tools in the left column to locate direct code integrations or simulator setups.
                                    </div>
                                  </div>

                                  {/* Gemini Search Grounding Block */}
                                  <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 space-y-3">
                                    <div className="flex items-center justify-between gap-3">
                                      <div className="flex items-center gap-2">
                                        <Sparkles className="h-4 w-4 text-cyan-400" />
                                        <span className="font-bold text-sm">AI Search Grounding</span>
                                      </div>
                                      {!topicUpdates[topic.id]?.text && (
                                        <button 
                                          onClick={() => fetchTopicUpdate(topic.id, topic.title, topic.description)}
                                          disabled={topicUpdates[topic.id]?.loading}
                                          className="text-xs bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
                                        >
                                          {topicUpdates[topic.id]?.loading ? (
                                            <><RefreshCw className="h-3 w-3 animate-spin" /> Searching...</>
                                          ) : (
                                            "Get Latest Breakthroughs"
                                          )}
                                        </button>
                                      )}
                                    </div>
                                    
                                    {topicUpdates[topic.id]?.error && (
                                      <div className="text-red-400 text-xs bg-red-400/10 p-2 rounded border border-red-500/20">
                                        {topicUpdates[topic.id]?.error}
                                      </div>
                                    )}

                                    {topicUpdates[topic.id]?.text && (
                                      <div className="text-sm text-slate-300 leading-relaxed border-t border-slate-700 pt-3">
                                        <div className="text-[10px] text-cyan-400 font-bold mb-1 uppercase tracking-widest">Latest Updates (via Google Search)</div>
                                        {topicUpdates[topic.id]?.text}
                                      </div>
                                    )}
                                  </div>

                                  {/* Mark completed block */}
                                  <div className="flex justify-end pt-2">
                                    <button
                                      onClick={() => handleToggleTopic(topic.id)}
                                      className={`text-xs px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all ${
                                        isCompleted
                                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200'
                                          : 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
                                      }`}
                                    >
                                      {isCompleted ? (
                                        <>
                                          <Check className="h-3.5 w-3.5" /> Concept Mastered
                                        </>
                                      ) : (
                                        <>Mark as Mastered</>
                                      )}
                                    </button>
                                  </div>

                                </div>
                              )}

                            </div>
                          );
                        })}
                      </div>

                    </div>
                  ))
                )}

              </motion.div>
            )}

            {/* 3B. COMPREHENSIVE HANDS-ON PROJECT WORKSPACE */}
            {activeTab === 'project' && (
              <motion.div
                key="project-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 relative overflow-hidden">
                  
                  {/* AI Project Generator */}
                  <div className="mb-8 p-4 bg-gradient-to-r from-cyan-50 to-indigo-50 border border-cyan-100 rounded-2xl">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="h-5 w-5 text-cyan-500" />
                      <h3 className="font-bold text-sm text-slate-800 font-display">Custom AI Project Generator</h3>
                    </div>
                    <p className="text-xs text-slate-600 mb-3">
                      Want a different challenge? Give the AI some instructions to generate a new hands-on project for this phase.
                    </p>
                    
                    {!showProjectGenerator ? (
                      <button 
                        onClick={() => setShowProjectGenerator(true)}
                        className="text-xs font-bold bg-white border border-slate-200 px-4 py-2 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
                      >
                        Create Custom Project
                      </button>
                    ) : (
                      <div className="space-y-3">
                        <textarea
                          placeholder="E.g., I want to build a quadcopter that uses computer vision to track a red ball..."
                          className="w-full text-sm p-3 rounded-xl border border-slate-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none resize-none bg-white"
                          rows={3}
                          value={projectInstructions}
                          onChange={(e) => setProjectInstructions(e.target.value)}
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleGenerateProject(activePhase.id, activePhase.title)}
                            disabled={isGeneratingProject}
                            className="text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-900 px-4 py-2 rounded-xl transition-colors disabled:opacity-50 flex items-center gap-2"
                          >
                            {isGeneratingProject ? (
                              <><RefreshCw className="h-3.5 w-3.5 animate-spin" /> Generating...</>
                            ) : (
                              'Generate Project'
                            )}
                          </button>
                          <button
                            onClick={() => setShowProjectGenerator(false)}
                            className="text-xs font-bold text-slate-500 hover:text-slate-800 px-4 py-2"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Title Ribbon */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-cyan-600 bg-cyan-50 border border-cyan-100 px-2.5 py-0.5 rounded-lg font-display">
                        Phase {activePhase.num} Capstone Integration
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 font-display mt-2">
                        {currentProject.title}
                      </h2>
                    </div>

                    <button
                      onClick={() => handleToggleProject(currentProject.id)}
                      className={`px-4 py-2.5 rounded-2xl font-bold text-sm cursor-pointer flex items-center gap-2 transition-all ${
                        completedProjects.includes(currentProject.id)
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200'
                          : 'bg-slate-900 text-white hover:bg-slate-800 shadow-md shadow-slate-950/10'
                      }`}
                    >
                      {completedProjects.includes(currentProject.id) ? (
                        <>
                          <Check className="h-4.5 w-4.5" /> Project Launched!
                        </>
                      ) : (
                        <>Mark Project Completed</>
                      )}
                    </button>
                  </div>

                  <p className="text-slate-600 text-sm mt-4 leading-relaxed">
                    {currentProject.description}
                  </p>

                  {/* Project Core Deliverable Objective */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mt-6">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider font-display">
                      Core Performance Objective
                    </h4>
                    <p className="text-slate-800 text-xs mt-1.5 font-medium leading-relaxed">
                      {currentProject.objective}
                    </p>
                  </div>

                  {/* Two-Column split for BOM & Instructions */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6 pt-6 border-t border-slate-100">
                    
                    {/* Bill of Materials (4 Cols) */}
                    <div className="md:col-span-5 space-y-4">
                      <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                        <Wrench className="h-4 w-4 text-slate-500" />
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-display">
                          Required Components
                        </h4>
                      </div>

                      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
                        {currentProject.materials.map(mat => {
                          const isChecked = !!checkedMaterials[mat];
                          return (
                            <button
                              key={mat}
                              onClick={() => handleToggleMaterial(mat)}
                              className="w-full text-left p-2.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/50 flex items-start gap-3 transition-colors text-xs text-slate-700 font-medium"
                            >
                              <div className="mt-0.5 flex-shrink-0">
                                {isChecked ? (
                                  <CheckCircle2 className="h-4.5 w-4.5 text-slate-900 fill-slate-100" />
                                ) : (
                                  <Circle className="h-4.5 w-4.5 text-slate-300" />
                                )}
                              </div>
                              <span className={isChecked ? 'line-through text-slate-400 font-normal' : ''}>
                                {mat}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step-by-Step Instructions (7 Cols) */}
                    <div className="md:col-span-7 space-y-4">
                      <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                        <Terminal className="h-4 w-4 text-slate-500" />
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-display">
                          Build &amp; Deployment Instructions
                        </h4>
                      </div>

                      <div className="space-y-3">
                        {currentProject.steps.map((step, sIdx) => (
                          <div 
                            key={sIdx}
                            className="bg-slate-50 border border-slate-150 rounded-2xl p-3 flex gap-3 text-xs leading-relaxed"
                          >
                            <span className="font-mono font-bold text-slate-400 bg-slate-200/50 h-5 w-5 rounded flex items-center justify-center flex-shrink-0">
                              {sIdx + 1}
                            </span>
                            <span className="text-slate-700">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>

                {/* Firmware/Software Code Template block */}
                <div className="bg-slate-950 text-slate-100 rounded-3xl border border-slate-900 overflow-hidden shadow-xl">
                  
                  {/* Shell Terminal Header */}
                  <div className="bg-slate-900 px-6 py-3 border-b border-slate-850 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                      <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      
                      <span className="ml-3 text-xs text-slate-400 font-mono flex items-center gap-1.5">
                        <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                        {currentProject.codeTemplate.filename}
                      </span>
                    </div>

                    <button
                      onClick={() => handleCopyCode(currentProject.codeTemplate.filename, currentProject.codeTemplate.code)}
                      className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-mono py-1 px-2.5 hover:bg-slate-800 rounded-lg border border-slate-800 cursor-pointer"
                    >
                      {copiedFilename === currentProject.codeTemplate.filename ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Terminal Code Content Area */}
                  <div className="p-6 overflow-x-auto font-mono text-xs text-slate-300 leading-relaxed bg-slate-950/80">
                    <pre className="whitespace-pre">
                      {currentProject.codeTemplate.code}
                    </pre>
                  </div>

                  {/* Interactive Terminal footer */}
                  <div className="bg-slate-900/60 p-4 border-t border-slate-850 text-center">
                    <p className="text-[10px] text-slate-500">
                      Compile and deploy this script locally to complete your physical or simulated milestone check.
                    </p>
                  </div>

                </div>

              </motion.div>
            )}

            {/* 3C. KNOWLEDGE ASSESSMENT CHALENGE TAB */}
            {activeTab === 'quiz' && (
              <motion.div
                key="quiz-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                
                {/* Milestone Badge Card */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 text-center space-y-3 relative overflow-hidden">
                  
                  {/* Decorative Radiant Background */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50/20 via-transparent to-amber-50/20 pointer-events-none" />
                  
                  {/* Animated Badge Frame */}
                  <div className="mx-auto h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center relative shadow-inner">
                    {completedQuizzes.includes(activePhase.id) ? (
                      <motion.div 
                        initial={{ scale: 0.8, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center shadow-md border-2 border-white"
                      >
                        <Trophy className="h-10 w-10 text-white fill-white animate-bounce mt-1" />
                      </motion.div>
                    ) : (
                      <HelpCircle className="h-10 w-10 text-slate-400" />
                    )}
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-display">
                      Phase Milestone Badge
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 font-display mt-0.5">
                      {activePhase.badge} Qualification Assessment
                    </h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                      Complete this multiple choice check. Achieve a perfect score of 3/3 correct answers to officially earn and unlock the physical qualification credential!
                    </p>
                  </div>
                </div>

                {/* Individual Question Sheets */}
                <div className="space-y-5">
                  {activePhase.quizzes.map((q, idx) => {
                    const selectedIdx = quizSelections[q.id];
                    const isSubmitted = quizSubmitted[activePhase.id];
                    const isCorrect = selectedIdx === q.correctIndex;
                    
                    return (
                      <div 
                        key={q.id}
                        className={`bg-white rounded-3xl p-5 border shadow-xs transition-all ${
                          isSubmitted
                            ? isCorrect
                              ? 'border-emerald-200 bg-emerald-50/10'
                              : 'border-rose-200 bg-rose-50/10'
                            : 'border-slate-200'
                        }`}
                      >
                        <div className="flex gap-3">
                          <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 h-5 w-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                            Q{idx + 1}
                          </span>
                          <h4 className="text-sm font-bold text-slate-900 leading-snug">
                            {q.question}
                          </h4>
                        </div>

                        {/* Options Stack */}
                        <div className="mt-4 grid grid-cols-1 gap-2.5">
                          {q.options.map((opt, oIdx) => {
                            const isSelected = selectedIdx === oIdx;
                            const isRightAnswer = oIdx === q.correctIndex;
                            
                            let optStyle = 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50';
                            if (isSelected) optStyle = 'border-slate-900 bg-slate-900 text-white';
                            
                            if (isSubmitted) {
                              if (isRightAnswer) {
                                optStyle = 'border-emerald-500 bg-emerald-500 text-white font-semibold';
                              } else if (isSelected) {
                                optStyle = 'border-rose-500 bg-rose-500 text-white';
                              } else {
                                optStyle = 'border-slate-100 bg-slate-50 text-slate-400';
                              }
                            }

                            return (
                              <button
                                key={oIdx}
                                disabled={isSubmitted}
                                onClick={() => handleSelectQuizOption(q.id, oIdx)}
                                className={`w-full text-left p-3 rounded-2xl border text-xs transition-all flex items-center justify-between cursor-pointer ${optStyle}`}
                              >
                                <span>{opt}</span>
                                {isSubmitted && isRightAnswer && (
                                  <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-600 px-2 py-0.5 rounded text-white font-display ml-2">
                                    Correct
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Rich Explanatory notes displayed post submission */}
                        {isSubmitted && (
                          <div className={`mt-4 p-4 rounded-2xl text-xs leading-relaxed border ${
                            isCorrect 
                              ? 'bg-emerald-50/50 text-emerald-950 border-emerald-100' 
                              : 'bg-rose-50/50 text-rose-950 border-rose-100'
                          }`}>
                            <span className="font-bold block mb-1">Concept Explanation:</span>
                            {q.explanation}
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>

                {/* Submissions Action Row */}
                <div className="flex justify-end gap-3 pt-2">
                  {quizSubmitted[activePhase.id] ? (
                    <button
                      onClick={() => handleRetryQuiz(activePhase.id)}
                      className="text-xs font-bold text-slate-600 hover:text-slate-800 bg-slate-100 px-4 py-2.5 rounded-2xl border border-slate-200 hover:bg-slate-200 flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" /> Reset &amp; Retake Quiz
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSubmitQuiz(activePhase.id)}
                      className="text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 px-5 py-2.5 rounded-2xl shadow-md shadow-slate-950/10 flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Trophy className="h-3.5 w-3.5 text-amber-400" /> Submit Assessment
                    </button>
                  )}
                </div>

              </motion.div>
            )}

            {/* 3D. RECOMMENDED RESOURCE HUB TAB */}
            {activeTab === 'resources' && (
              <motion.div
                key="resources-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {activePhase.resources.map(res => (
                  <a
                    key={res.title}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white rounded-3xl p-5 border border-slate-200 hover:border-slate-350 shadow-xs hover:shadow-md transition-all group block text-left"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        {/* Type Label */}
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                            res.type === 'video' 
                              ? 'bg-rose-100 text-rose-800 border border-rose-200' 
                              : res.type === 'book'
                                ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                                : res.type === 'interactive'
                                  ? 'bg-teal-100 text-teal-800 border border-teal-200'
                                  : 'bg-slate-100 text-slate-800 border border-slate-200'
                          }`}>
                            {res.type}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">
                            {res.platform}
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-slate-950 mt-2.5 group-hover:text-indigo-600 transition-colors flex items-center gap-1 font-display leading-tight">
                          {res.title}
                        </h4>
                        
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {res.description}
                        </p>
                      </div>

                      <div className="h-8 w-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-600 flex-shrink-0 transition-all">
                        <ExternalLink className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-50 flex justify-between items-center text-[10px]">
                      <span className="font-semibold text-slate-400">Estimated Cost:</span>
                      <span className="font-bold text-emerald-600 uppercase tracking-wider">{res.cost}</span>
                    </div>
                  </a>
                ))}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </main>
      </>) : (
        <CareerPaths phaseProgress={phaseProgress} />
      )}

      {/* 4. FOOTER & COMPREHENSIVE OUTCOMES SUMMARY */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 relative overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_100%,#000_70%,transparent_100%)] opacity-20" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Title / Mission line (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-white">
                <Rocket className="h-5 w-5 text-cyan-400" />
                <span className="font-bold font-display text-base tracking-tight">AeroRobo Curriculum Board</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                This comprehensive pathway is engineered to bridge raw theoretical physical mathematics with active computer vision algorithms, microcontrollers, and modern swarm simulation tools (ROS 2/Gazebo).
              </p>
              <div className="text-[11px] text-slate-500 font-mono">
                System Time UTC: 2026-07-01 | Client Persistent Storage
              </div>
            </div>

            {/* Curriculum statistics outline (7 cols) */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6">
              
              <div>
                <h5 className="text-xs font-bold uppercase tracking-widest text-slate-300 font-display">Math &amp; Science</h5>
                <ul className="mt-2 text-xs space-y-1 text-slate-500">
                  <li>Calculus &amp; Linear Algebra</li>
                  <li>Ordinary Differential Equations</li>
                  <li>Newtonian Mechanical Physics</li>
                  <li>LiPo Battery Electrochemistry</li>
                </ul>
              </div>

              <div>
                <h5 className="text-xs font-bold uppercase tracking-widest text-slate-300 font-display">Mechatronics &amp; AI</h5>
                <ul className="mt-2 text-xs space-y-1 text-slate-500">
                  <li>ARM Cortex (STM32) firmware</li>
                  <li>Closed-loop PID tuning</li>
                  <li>PyTorch object classification</li>
                  <li>Quantization &amp; Edge execution</li>
                </ul>
              </div>

              <div>
                <h5 className="text-xs font-bold uppercase tracking-widest text-slate-300 font-display">Aerospace Autonomy</h5>
                <ul className="mt-2 text-xs space-y-1 text-slate-500">
                  <li>ROS 2 Middleware nodes</li>
                  <li>Gazebo physical simulations</li>
                  <li>Decentralized Swarm Boids</li>
                  <li>Orbital Keplers dynamics</li>
                </ul>
              </div>

            </div>

          </div>

          <div className="border-t border-slate-800 pt-6 text-center text-[10px] text-slate-500">
            AeroRobo Pathfinder Roadmap &copy; 2026. Architected for aerospace engineers and autonomy developers. All curriculum modules are strictly free/low-cost with certified learning pathways.
          </div>

        </div>
      </footer>

    </div>
  );
}
