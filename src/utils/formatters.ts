import { JobType, ExperienceLevel } from '../types/enums';

export const formatSalary = (min: number, max: number): string => {
  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return `$${(num / 1000).toFixed(0)}k`;
    }
    return `$${num.toLocaleString()}`;
  };
  
  if (min && max) {
    return `${formatNumber(min)} - ${formatNumber(max)}`;
  }
  if (min) {
    return `${formatNumber(min)}+`;
  }
  return 'Salary not specified';
};

export const formatMatchScore = (score: number): string => {
  return `${Math.round(score)}%`;
};

export const formatJobType = (type: JobType): string => {
  const typeMap = {
    [JobType.FULL_TIME]: 'Full-time',
    [JobType.PART_TIME]: 'Part-time',
    [JobType.CONTRACT]: 'Contract',
    [JobType.FREELANCE]: 'Freelance'
  };
  return typeMap[type] || type;
};

export const formatExperienceLevel = (level: ExperienceLevel): string => {
  const levelMap = {
    [ExperienceLevel.ENTRY]: 'Entry Level',
    [ExperienceLevel.MID]: 'Mid Level', 
    [ExperienceLevel.SENIOR]: 'Senior Level'
  };
  return levelMap[level] || level;
};

export const formatDatePosted = (date: Date): string => {
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) return '1 day ago';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
  return `${Math.ceil(diffDays / 30)} months ago`;
};