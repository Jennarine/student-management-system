export interface Student {
  id?: number;
  name: string;
  course: string;
  score: number;
  status: 'Active' | 'Inactive' | 'Alumni' | string;
  email?: string;
  phone?: string;
  createdAt?: string; // ISO date
}