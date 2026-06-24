export interface Scene {
  id: string;
  name: string;
  type: 'outdoor' | 'indoor' | 'facility';
  heat: 'high' | 'medium' | 'low';
  problemCount: number;
  x: number;
  y: number;
  image: string;
  description: string;
  problems: Problem[];
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  heat: 'high' | 'medium' | 'low';
}

export interface Task {
  id: string;
  title: string;
  method: string;
  status: 'completed' | 'in-progress' | 'pending';
  estimatedTime: string;
  description: string;
}

export interface Proposal {
  id: string;
  title: string;
  category: string;
  status: 'draft' | 'reviewing' | 'adopted' | 'implemented' | 'rejected';
  summary: string;
  author: string;
  authorClass: string;
  authorAvatar: string;
  time: string;
  votes: number;
  comments: number;
  heat: 'high' | 'medium' | 'low';
}

export interface ChatMessage {
  id: string;
  role: 'ai' | 'student';
  content: string;
}

export interface Course {
  id: string;
  name: string;
  category: string;
  hours: number;
  students: number;
  difficulty: string;
  description: string;
  coverColor: string;
}

export interface Achievement {
  id: string;
  name: string;
  icon: string;
  condition: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  type: 'explore' | 'proposal' | 'achievement';
  title: string;
  description: string;
}

export interface Speech {
  id: string;
  role: 'student' | 'teacher' | 'admin';
  name: string;
  avatar: string;
  content: string;
  time: string;
}

export interface TrackingProposal {
  id: string;
  title: string;
  status: 'in-progress' | 'completed';
  stages: TrackingStage[];
  feedbacks: TrackingFeedback[];
}

export interface TrackingStage {
  name: string;
  date: string;
  completed: boolean;
  current: boolean;
}

export interface TrackingFeedback {
  time: string;
  role: string;
  name: string;
  content: string;
}

export type UserRole = 'student' | 'teacher' | 'admin';

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  children?: NavItem[];
}
