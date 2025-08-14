// Job types and experience levels
export enum JobType {
  FULL_TIME = 'full-time',
  PART_TIME = 'part-time', 
  CONTRACT = 'contract',
  FREELANCE = 'freelance'
}

export enum ExperienceLevel {
  ENTRY = 'entry',
  MID = 'mid',
  SENIOR = 'senior'
}

export enum UploadStatus {
  IDLE = 'idle',
  UPLOADING = 'uploading',
  PROCESSING = 'processing', 
  SUCCESS = 'success',
  ERROR = 'error'
}

export enum SortOption {
  MATCH_SCORE = 'match-score',
  SALARY_HIGH = 'salary-high',
  SALARY_LOW = 'salary-low',
  DATE_POSTED = 'date-posted'
}