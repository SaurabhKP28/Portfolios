import { Project } from '../types/project';

export const projects: Project[] = [
  {
  id: '1',
  title: 'PromptXera',
  description: 'PromptXera is a frontend-focused learning platform where users practice prompts, follow structured tutorials, access real-time tech news, and explore curated AI tools for faster, practical skill development.',
  image: '/PromptXera.jpeg',  // correct public path
  techStack: ['React'],
  liveDemo: 'https://promptXera.com',
  github: '#',
  featured: true
}
,
  {
    id: '2',
    title: 'Recipe Management Platform',
    description: 'A full-featured recipe management system with user authentication, recipe creation, search, and favorites. Built with React and Node.js.',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    liveDemo: '#',
    github: '#',
    featured: true
  },
  {
    id: '3',
    title: 'Group Chatting Website',
    description: 'Real-time group chat application with WebSocket support, message history, and user presence indicators. Modern UI with responsive design.',
    image: 'https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express'],
    liveDemo: '#',
    github: '#',
    featured: true
  },
  
];
