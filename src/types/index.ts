import { Timestamp } from 'firebase/firestore';

export interface Task {
  id?: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  createdAt: Timestamp;
  updatedAt: Timestamp;
  userId: string;
  completed?: boolean; // Optional field for tracking completion
}