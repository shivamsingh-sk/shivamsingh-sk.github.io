/**
 * Top Navigation Bar Configuration
 *
 * Customize the links displayed in the primary header masthead.
 */

export interface NavItem {
  /** Navigation item label */
  title: string;
  /** Destination route or external URL */
  url: string;
}

export const navigation: NavItem[] = [
  { title: 'Research', url: '/research/' },
  { title: 'Publications', url: '/publications/' },
  { title: 'Experience', url: '/experience/' },
  { title: 'Conferences', url: '/conferences/' },
  { title: 'Certifications', url: '/certifications/' },
  { title: 'CV', url: '/cv/' },
];
