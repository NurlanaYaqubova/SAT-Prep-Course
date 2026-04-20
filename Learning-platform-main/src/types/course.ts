export interface Course {
  id: number | string;
  title: string;
  duration: string;
  rating: number;
  reviews: number;
  hour: string;
  price: string;
  tag: string;
  image: string;
  days: string;
  priceType: string;
  level: string;
  instructor: string;
  badge?: string;
  lectures?: number;
  description: string;
}
export interface Filters {
  priceType: "Pro" | "Free" | null;
  instructor: string | null;
  level: "Beginner" | "Intermediate" | "Advanced" | null;
  title: string | null;
  duration: number | null;
  searchQuery: string;
}
