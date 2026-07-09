export type NavItem = {
  label: string;
  href: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  benefits: string[];
  availability: string;
  packaging: string;
  image: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  audience: string[];
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
};
