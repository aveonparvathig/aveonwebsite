export type Testimonial = {
  name: string;
  role: string;
  institution: string;
  text: string;
  rating: number;
};

/** Add only real, client-approved testimonials here. */
export const testimonials: Testimonial[] = [];
