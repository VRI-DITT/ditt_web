// types.ts
export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  attendees?: string;
  image: string;
  topics?: string[];
  type: "featured" | "upcoming";
  hasLandingPage?: boolean;
  landingPageUrl?: string;
}
