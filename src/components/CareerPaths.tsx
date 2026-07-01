import React from 'react';
import { CURRICULUM, TOOLS } from '../data/curriculum';
import { Briefcase, Target, Wrench, BookOpen } from 'lucide-react';

const CAREER_PATHS = [
  {
    id: 'gnc',
    title: 'GNC Engineer',
    subtitle: 'Guidance, Navigation & Control',
    description: 'Design the algorithms that allow drones, rockets, and satellites to estimate their position and navigate complex environments safely.',
    criticalPhases: ['phase-1', 'phase-4'],
    recommendedTools: ['px4', 'matlab', 'stm32'],
    skills: ['Optimal Control', 'Kalman Filtering', 'Sensor Fusion', 'Rigid Body Dynamics']
  },
  {
    id: 'embedded',
    title: 'Embedded Systems Engineer',
    subtitle: 'Hardware & Firmware',
    description: 'Write the low-level, real-time code that runs directly on microcontrollers to interface with sensors, actuators, and communication buses.',
    criticalPhases: ['phase-2'],
    recommendedTools: ['stm32', 'arduino'],
    skills: ['C/C++', 'FreeRTOS', 'PCB Design', 'CAN/SPI/I2C', 'Hardware Timers']
  },
  {
    id: 'autonomy',
    title: 'Robotics Autonomy Architect',
    subtitle: 'AI & Perception',
    description: 'Develop the high-level intelligence for robots, encompassing computer vision, deep learning, SLAM, and multi-agent swarm coordination.',
    criticalPhases: ['phase-3', 'phase-4'],
    recommendedTools: ['ros2', 'pytorch', 'gazebo'],
    skills: ['SLAM', 'Computer Vision', 'Path Planning', 'ROS 2 DDS', 'Deep Learning']
  },
  {
    id: 'mechatronics',
    title: 'Mechatronics Engineer',
    subtitle: 'Mechanical & Electrical Integration',
    description: 'Bridge the gap between physical mechanics and electronic control by modeling physical plants, selecting actuators, and tuning PID loops.',
    criticalPhases: ['phase-1', 'phase-2'],
    recommendedTools: ['matlab', 'stm32', 'arduino'],
    skills: ['Actuator Sizing', 'PID Tuning', 'System Modeling', 'Circuit Design']
  }
];

export function CareerPaths({ phaseProgress }: { phaseProgress: Record<string, any> }) {
  // calculate match percentage for each career based on critical phases
  const getCareerMatch = (criticalPhases: string[]) => {
    let totalProgress = 0;
    criticalPhases.forEach(pId => {
      totalProgress += (phaseProgress[pId]?.percentage || 0);
    });
    return Math.round(totalProgress / criticalPhases.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 bg-slate-50 flex-1">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 font-display">Career Pathways</h2>
        <p className="text-slate-600 mt-2 max-w-3xl text-sm">
          Map your curriculum progress to specific industry roles. Focus your learning on the phases most critical for your target career.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CAREER_PATHS.map(career => {
          const matchPercent = getCareerMatch(career.criticalPhases);
          
          return (
            <div key={career.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all relative overflow-hidden flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100 text-cyan-600">
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 font-display">{career.title}</h3>
                    <p className="text-xs font-semibold text-cyan-600 uppercase tracking-wider">{career.subtitle}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-800 font-display">{matchPercent}%</div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Readiness</div>
                </div>
              </div>
              
              <p className="text-sm text-slate-600 mb-6 flex-1">
                {career.description}
              </p>
              
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5"><Target className="h-3.5 w-3.5" /> Critical Phases</h4>
                  <div className="space-y-2">
                    {career.criticalPhases.map(phaseId => {
                      const phase = CURRICULUM.find(p => p.id === phaseId);
                      const phaseProg = phaseProgress[phaseId]?.percentage || 0;
                      return (
                        <div key={phaseId} className="flex items-center justify-between bg-slate-50 p-2 rounded-lg border border-slate-100">
                          <span className="text-xs font-semibold text-slate-700">Phase {phase?.num}: {phase?.title}</span>
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 bg-slate-200 rounded-full overflow-hidden">
                              <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${phaseProg}%` }} />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 w-6 text-right">{phaseProg}%</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" /> Core Skills</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {career.skills.map(skill => (
                      <span key={skill} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-semibold rounded-md border border-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5"><Wrench className="h-3.5 w-3.5" /> Recommended Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {career.recommendedTools.map(tId => {
                      const tool = TOOLS.find(t => t.id === tId);
                      return tool ? (
                        <div key={tId} className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                          <div className={`w-2 h-2 rounded-full ${tool.logoColor}`} />
                          <span className="text-[10px] font-bold text-slate-700">{tool.name}</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
