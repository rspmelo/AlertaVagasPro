
export enum UserRole {
  CANDIDATE = 'candidate',
  EMPLOYER = 'employer',
  ADMIN = 'admin'
}

export enum SubscriptionPlan {
  FREE = 'free',
  PRO = 'pro',
  COMPANY = 'company'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  plan: SubscriptionPlan;
  avatar?: string;
}

export interface Job {
  id: string;
  employerId: string;
  employerName: string;
  title: string;
  location: string;
  salary: number;
  shift: 'Day' | 'Night' | 'Flexible' | 'Weekends';
  description: string;
  createdAt: string;
  requirements: string[];
  tags: string[];
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  candidateName: string;
  status: 'pending' | 'reviewed' | 'interviewed' | 'rejected';
  appliedAt: string;
  resumeUrl?: string;
}

export interface UserPreferences {
  roles: string[];
  cities: string[];
  minSalary: number;
  radiusKm: number;
  shifts: string[];
  telegramEnabled: boolean;
}
