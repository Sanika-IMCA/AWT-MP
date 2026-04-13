import React from 'react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React / Next.js", level: 90, color: "bg-blue-500" },
        { name: "Tailwind CSS", level: 95, color: "bg-teal-400" },
        { name: "Three.js / WebGL", level: 75, color: "bg-purple-500" }
      ]
    },
    {
      title: "Backend & Systems",
      skills: [
        { name: "Node.js", level: 85, color: "bg-green-500" },
        { name: "Python", level: 80, color: "bg-yellow-400" },
        { name: "PostgreSQL", level: 70, color: "bg-blue-400" }
      ]
    }
  ];

  const stats = [
    { label: "Commits", value: "1,204", trend: "+12%" },
    { label: "Projects", value: "14", trend: "Active" },
    { label: "Coffee", value: "∞", trend: "Critical" }
  ];

  return (
    <div className="h-full w-full p-6 bg-transparent text-gray-200 overflow-y-auto custom-scrollbar">
      {/* Top Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-[#181825]/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">{stat.label}</span>
            <span className="text-2xl font-bold text-white">{stat.value}</span>
            <span className="text-[10px] text-indigo-400 mt-1">{stat.trend}</span>
          </div>
        ))}
      </div>

      {/* Skill Bars */}
      <div className="space-y-6">
        {skillCategories.map((category, i) => (
          <div key={i} className="bg-[#181825]/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-lg">
            <h3 className="text-sm font-bold text-indigo-300 mb-4 uppercase tracking-wide">{category.title}</h3>
            <div className="space-y-4">
              {category.skills.map((skill, j) => (
                <div key={j}>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-gray-500">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className={`h-full ${skill.color} rounded-full shadow-[0_0_10px_currentColor]`} 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
