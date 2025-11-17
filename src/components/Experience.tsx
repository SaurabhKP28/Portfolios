import { Award, BookOpen, Calendar } from 'lucide-react';

const timelineData = [
  {
    type: 'education',
    icon: BookOpen,
    title: 'Master of Technology',
    institution: 'University Name',
    period: '2022 - 2024',
    description: 'Specialized in Computer Science with focus on Full Stack Development and AI/ML.',
    color: 'blue'
  },
  {
    type: 'education',
    icon: BookOpen,
    title: 'Bachelor of Technology',
    institution: 'University Name',
    period: '2018 - 2022',
    description: 'Computer Science and Engineering with First Class honors.',
    color: 'blue'
  },
  {
    type: 'certification',
    icon: Award,
    title: 'Full Stack Development',
    institution: 'Online Platform',
    period: '2023',
    description: 'Comprehensive course covering MERN stack, REST APIs, and modern web development practices.',
    color: 'purple'
  },
  {
    type: 'certification',
    icon: Award,
    title: 'AI & Machine Learning',
    institution: 'Online Platform',
    period: '2023',
    description: 'Introduction to AI/ML concepts, neural networks, and practical applications.',
    color: 'purple'
  }
];

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 text-white">
            Education & Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
          <p className="mt-6 text-white/70 text-lg">My academic journey and achievements</p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>

          {timelineData.map((item, index) => {
            const Icon = item.icon;
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                className={`relative mb-12 ${isLeft ? 'md:pr-1/2' : 'md:pl-1/2'}`}
              >
                <div className={`flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8`}>
                  <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 group">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`p-2 bg-${item.color}-500/20 rounded-lg`}>
                          <Icon className={`text-${item.color}-400`} size={20} />
                        </div>
                        <span className={`text-${item.color}-400 text-sm font-semibold uppercase tracking-wider`}>
                          {item.type}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                        {item.title}
                      </h3>

                      <div className="flex items-center gap-2 text-white/70 mb-3">
                        <Calendar size={16} />
                        <span className="text-sm">{item.period}</span>
                      </div>

                      <p className="text-blue-300 font-medium mb-2">{item.institution}</p>
                      <p className="text-white/60">{item.description}</p>
                    </div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-4 border-slate-900 z-10 group-hover:scale-125 transition-transform duration-300"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
