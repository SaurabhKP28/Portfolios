import { Database, Server, Smartphone, Zap } from 'lucide-react';
import { memo, useState } from 'react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Smartphone,
    color: 'blue',
    skills: [
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'HTML/CSS', level: 95 }
    ]
  },
  {
    title: 'Backend',
    icon: Server,
    color: 'purple',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express', level: 90 },
      { name: 'REST APIs', level: 88 }
    ]
  },
  {
    title: 'Database',
    icon: Database,
    color: 'green',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'PostgreSQL', level: 75 }
    ]
  },
  {
    title: 'Tools & Other',
    icon: Zap,
    color: 'orange',
    skills: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'Vite', level: 85 },
      { name: 'AI/ML Basics', level: 70 }
    ]
  }
];

const Skills = memo(function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="min-h-screen flex items-center py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 text-white">
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-white/70 text-lg">Technologies I work with</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 bg-${category.color}-500/20 rounded-lg`}>
                    <Icon className={`text-${category.color}-400`} size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className="group"
                    >
                      <div className="flex justify-between mb-2">
                        <span className="text-white/90 text-sm font-medium">{skill.name}</span>
                        <span className={`text-${category.color}-400 text-sm font-bold transition-opacity duration-300 ${hoveredSkill === skill.name ? 'opacity-100' : 'opacity-0'}`}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r from-${category.color}-400 to-${category.color}-600 rounded-full transition-all duration-1000 ease-out`}
                          style={{
                            width: hoveredSkill === skill.name ? `${skill.level}%` : '0%'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 max-w-6xl mx-auto">
          {['React', 'Node.js', 'Express', 'MySQL', 'MongoDB', 'Tailwind', 'Git', 'TypeScript'].map((tech) => (
            <div
              key={tech}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 hover:border-white/30 transition-all duration-300 cursor-pointer group"
            >
              <p className="text-white/70 group-hover:text-white text-sm font-medium">{tech}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Skills;
