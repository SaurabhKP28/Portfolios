export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveDemo?: string;
  github?: string;
  featured?: boolean;
}
