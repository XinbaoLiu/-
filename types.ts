
export enum Budget {
  Budget = "Budget",
  Moderate = "Moderate",
  Luxury = "Luxury",
}

export enum Companion {
  Solo = "Solo",
  Couple = "Couple",
  Family = "Family",
  Friends = "Friends",
}

export type Language = 'en' | 'zh';

export interface TripFormData {
  destination: string;
  days: number;
  budget: Budget;
  companion: Companion;
  interests: string[];
}

export interface RouteSuggestion {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  estimatedCost: string;
  matchLabel: string; // e.g., "Best for Foodies"
}

export interface Activity {
  id?: string; // meaningful for editing
  time: string;
  title: string;
  description: string;
  placeName: string;
  locationHint: string; 
}

export interface DayPlan {
  dayNumber: number;
  theme: string;
  activities: Activity[];
}

export interface Itinerary {
  tripTitle: string;
  destinationSummary: string;
  packingTips: string[];
  localFoodToTry: string[];
  days: DayPlan[];
}

export interface LoadingStep {
  message: string;
  active: boolean;
}
