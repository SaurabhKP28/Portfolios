import { Project } from '../types/project';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Recipe Management Platform',
    description: 'A full-featured recipe management system with user authentication, recipe creation, search, and favorites. Built with React and Node.js.',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    liveDemo: '#',
    github: '#',
    featured: true
  },
  {
    id: '2',
    title: 'Group Chatting Website',
    description: 'Real-time group chat application with WebSocket support, message history, and user presence indicators. Modern UI with responsive design.',
    image: 'https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express'],
    liveDemo: '#',
    github: '#',
    featured: true
  },
  {
    id: '3',
    title: 'Salon Management System',
    description: 'Complete salon management solution with appointment booking, customer management, service tracking, and payment integration.',
    image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    liveDemo: '#',
    github: '#',
    featured: true
  },
  {
    id: '4',
    title: 'AI Resume Analyzer',
    description: 'AI-powered resume analysis tool that provides insights, suggestions, and scoring. Uses machine learning to match resumes with job descriptions.',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Python', 'TensorFlow', 'Node.js', 'MongoDB'],
    liveDemo: '#',
    github: '#',
    featured: true
  }
];
