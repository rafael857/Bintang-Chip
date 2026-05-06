export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
};

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
};

export const companyInfo = {
  name: "BintangChip",
  industry: "Semiconductor Supplier",
  rating: 4.4,
  reviews: 205,
  address:
    "VIP Office, Ad Premier Office Park, Jl. TB Simatupang 5 Suite 6, Ragunan, Pasar Minggu, Jakarta Selatan 12550",
  hours: "Open 24 hours",
  phone: "0853-8566-3516",
  whatsapp: "6285385663516",
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: "Very good",
    author: "Dewi Santoso",
    role: "Procurement Manager",
    rating: 4.4,
  },
  {
    id: "t2",
    quote: "Interesting, comfortable",
    author: "Arif Setiawan",
    role: "Supply Chain Director",
    rating: 4.4,
  },
  {
    id: "t3",
    quote: "Good",
    author: "Maya Putri",
    role: "Product Engineering Lead",
    rating: 4.4,
  },
];

export const contactSubmissions: ContactSubmission[] = [];
