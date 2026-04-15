export type Service = {
  _id: string;
  num: string;
  title: string;
  description: string;
  tag: string;
  order: number;
};

export type FAQ = {
  _id: string;
  num: string;
  question: string;
  answer: string;
  order: number;
};
export type Testimonial = {
  _id: string;
  stars: number;
  name: string;
  role: string;
  quote: string;
  initials: string;
  color: string;
  metric: string;
  metricLabel: string;
  order: number;
};

export type About = {
  _id: string;
  heading: string;
  paragraph1: string;
  paragraph2: string;
  image: any;
};

export type Stat = {
  _id: string;
  num: string;
  label: string;
  desc: string;
  order: number;
};

export type TrustItem = {
  icon: string;
  text: string;
};

export type Contact = {
  _id: string;
  heading: string;
  paragraph: string;
  trustItems: TrustItem[];
};
