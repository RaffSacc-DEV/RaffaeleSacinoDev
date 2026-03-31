export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  category: string;
  image: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}
