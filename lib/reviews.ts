/**
 * Real client reviews only. Never add one that a client did not give.
 * Square brackets mark words changed for the site (the reviewer named a team member).
 */
export type Review = { name: string; rating: number; quote: string; source?: string; project?: string };

export const reviews: Review[] = [
  { name: "Abdullah", rating: 5, source: "Upwork", project: "Appointment booking app", quote: "It was great working with [Tierop]. [The team is] very professional, skilled, and easy to work with. Highly recommended!" },
  { name: "Barrey Duddy", rating: 5, quote: "Good." },
];
