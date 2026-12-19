export interface NavItem {
  label: string;
  href: string;
}

export interface ServicePanelItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
}
