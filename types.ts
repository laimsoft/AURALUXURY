
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  price: string;
}

export interface Package {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  price: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}
