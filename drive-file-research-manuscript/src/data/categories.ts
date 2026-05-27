export interface ResearchCategory {
  id: string;
  label: string;
  subtitle: string;
  /** Short copy for the rotating hero card */
  description: string;
  /** Intro copy on the category listing page */
  longDescription: string;
  image: string;
  icon: string;
  gradient: string;
  primary: string;
  primaryMuted: string;
  accent: string;
}

export const RESEARCH_CATEGORIES: ResearchCategory[] = [
  {
    id: 'experimental',
    label: 'Experimental',
    subtitle: 'Trial-based studies',
    description:
      'Research that tests hypotheses through controlled variables, treatments, and measurable outcomes.',
    longDescription:
      'Browse experimental manuscripts where researchers manipulate conditions to study cause-and-effect relationships. Ideal for science fair projects, lab investigations, and intervention studies.',
    image: 'https://images.unsplash.com/photo-1593642634367-d91a135587b5?auto=format&fit=crop&w=800&q=80',
    icon: '🔬',
    gradient: 'linear(135deg, #6366f1 0%, #8b5cf6 100%)',
    primary: '#6366f1',
    primaryMuted: 'rgba(99, 102, 241, 0.12)',
    accent: '#8b5cf6',
  },
  {
    id: 'descriptive',
    label: 'Descriptive',
    subtitle: 'Observation & reporting',
    description:
      'Studies that document patterns, behaviors, or conditions as they exist—without manipulating variables.',
    longDescription:
      'Explore descriptive research that surveys, interviews, and records real-world phenomena. Common in social studies, case reports, and school-based documentation projects.',
    image: 'https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=800&q=80',
    icon: '📝',
    gradient: 'linear(135deg, #ec4899 0%, #f43f5e 100%)',
    primary: '#ec4899',
    primaryMuted: 'rgba(236, 72, 153, 0.12)',
    accent: '#f43f5e',
  },
  {
    id: 'developmental',
    label: 'Developmental',
    subtitle: 'Growth over time',
    description:
      'Research tracking change across stages—learning progress, longitudinal trends, and maturation over time.',
    longDescription:
      'Find developmental studies that follow subjects across time to understand growth, improvement, or evolving patterns in education and youth research.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    icon: '📊',
    gradient: 'linear(135deg, #0ea5e9 0%, #06b6d4 100%)',
    primary: '#0ea5e9',
    primaryMuted: 'rgba(14, 165, 233, 0.12)',
    accent: '#06b6d4',
  },
];

export function getCategoryBySlug(slug?: string): ResearchCategory | undefined {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase().trim();
  return RESEARCH_CATEGORIES.find(
    (c) => c.id === normalized || c.label.toLowerCase() === normalized
  );
}

export type HomeCard = Pick<
  ResearchCategory,
  'label' | 'subtitle' | 'description' | 'image' | 'id' | 'icon' | 'gradient' | 'primary' | 'accent'
>;

export const homeCards: HomeCard[] = RESEARCH_CATEGORIES.map(
  ({ label, subtitle, description, image, id, icon, gradient, primary, accent }) => ({
    label,
    subtitle,
    description,
    image,
    id,
    icon,
    gradient,
    primary,
    accent,
  })
);
