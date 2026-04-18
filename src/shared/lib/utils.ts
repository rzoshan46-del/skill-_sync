// Validation utilities
export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

export const validateForm = (email: string, password: string): string | null => {
  if (!email.trim()) return 'Email is required';
  if (!validateEmail(email)) return 'Invalid email format';
  if (!password) return 'Password is required';
  if (!validatePassword(password)) return 'Password must be at least 6 characters';
  return null;
};

export const calculateMatch = (jobSkills: string[], userSkills: string[]): number => {
  if (!jobSkills || !userSkills || jobSkills.length === 0) return 0;

  // Convert both to lowercase to avoid "React" vs "react" mismatches
  const overlap = jobSkills.filter((skill) =>
    userSkills.map((s) => s.toLowerCase()).includes(skill.toLowerCase())
  );

  return Math.round((overlap.length / jobSkills.length) * 100);
};
