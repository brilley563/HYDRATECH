export interface ServiceOffering {
  slug: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  meta: string;
  category: string;
  content: string[];
  illustrative: boolean;
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  readingTime: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  content: string[];
}

export interface InquiryInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}