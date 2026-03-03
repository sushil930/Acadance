/**
 * Predefined university subjects for the upload picker and filter chips.
 * Extend this list as new departments/courses are added.
 */
export const SUBJECTS: string[] = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Electronics',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Chemical Engineering',
  'Information Technology',
  'Data Science',
  'Artificial Intelligence',
  'Economics',
  'Business Administration',
  'Accounting',
  'Psychology',
  'English',
  'History',
  'Political Science',
  'Sociology',
  'Philosophy',
  'Law',
  'Medicine',
  'Pharmacy',
  'Architecture',
  'Environmental Science',
  'Biotechnology',
  'Other',
];

/** Academic years available for the upload picker and filter chips */
export const YEARS: string[] = ['2025', '2024', '2023', '2022', '2021', '2020'];

/** Resource type options — matches PostType union */
export const POST_TYPES = ['PYQ', 'Notes', 'Research Paper', 'Other'] as const;
