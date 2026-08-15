export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export function formatDateMinToday(): string {
  return new Date().toISOString().split('T')[0];
}
