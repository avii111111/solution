export type Inquiry = {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  country?: string;
  jobTitle?: string;
  inquiryType: string;
  message: string;
  createdDate: string;
};

export type DemoRequest = {
  id?: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  service: string;
  date: string;
  requirements: string;
  status: string;
  createdDate: string;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
};

export type EventRegistration = {
  id?: string;
  name: string;
  email: string;
  company: string;
  country: string;
  eventId: string;
  createdDate: string;
};

export type Testimonial = {
  id: string;
  name: string;
  company: string;
  rating: number;
  comment: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
};
