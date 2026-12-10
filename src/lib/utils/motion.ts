export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const glide = (): ScrollBehavior => (still() ? 'instant' : 'smooth');
