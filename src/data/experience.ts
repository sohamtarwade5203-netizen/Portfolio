export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  responsibilities: string[];
  badges: string[];
}

// Verified experience entries can be added here when available.
export const experiences: ExperienceEntry[] = [];
