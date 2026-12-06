// Placeholder data for testing the UI. Replace with Supabase later.

export type Lecture = {
  id: string;
  course: string;
  instructor: string;
  day: string;
  time: string;
  hall: string;
};

export const lectures: Lecture[] = [
  { id: "1", course: "Calculus I", instructor: "Dr. Sara Hassan", day: "Sunday", time: "09:00 – 10:30", hall: "Hall A" },
  { id: "2", course: "Intro to Programming", instructor: "Dr. Omar Khaled", day: "Sunday", time: "11:00 – 12:30", hall: "Lab 3" },
  { id: "3", course: "Physics I", instructor: "Dr. Mona Adel", day: "Monday", time: "10:00 – 11:30", hall: "Hall B" },
  { id: "4", course: "Technical Writing", instructor: "Dr. Youssef Nabil", day: "Tuesday", time: "13:00 – 14:30", hall: "Room 204" },
  { id: "5", course: "Data Structures", instructor: "Dr. Omar Khaled", day: "Wednesday", time: "09:00 – 10:30", hall: "Lab 1" },
];

export type Facility = {
  id: string;
  name: string;
  description: string;
  hours: string;
  location: string;
};

export const facilities: Facility[] = [
  { id: "1", name: "Football Pitch", description: "Full-size outdoor pitch. Book a slot for your team.", hours: "08:00 – 22:00", location: "North Campus" },
  { id: "2", name: "Swimming Pool", description: "Indoor pool with open swim and lane hours.", hours: "07:00 – 20:00", location: "Sports Complex" },
  { id: "3", name: "Gym", description: "Cardio and weights. Student ID required.", hours: "06:00 – 23:00", location: "Sports Complex" },
  { id: "4", name: "Basketball Court", description: "Outdoor court, first come first served.", hours: "08:00 – 21:00", location: "South Campus" },
];

export type Offer = { id: string; title: string; description: string; validUntil: string };
export type Subscription = { id: string; name: string; price: string; description: string };

export type Restaurant = {
  slug: string;
  name: string;
  description: string;
  location: string;
  hours: string;
  offers: Offer[];
  subscriptions: Subscription[];
};

export const restaurants: Restaurant[] = [
  {
    slug: "campus-cafe",
    name: "Campus Café",
    description: "Coffee, sandwiches, and quick breakfast.",
    location: "Main Building, Ground Floor",
    hours: "07:30 – 18:00",
    offers: [
      { id: "1", title: "Breakfast combo", description: "Sandwich and hot drink at a student price.", validUntil: "31 Dec" },
      { id: "2", title: "Second coffee free", description: "Buy one coffee, get the second free after 2 PM.", validUntil: "31 Jan" },
    ],
    subscriptions: [
      { id: "1", name: "Weekly coffee pass", price: "100 / week", description: "One coffee per day, Sunday to Thursday." },
      { id: "2", name: "Monthly meal plan", price: "600 / month", description: "One sandwich and one drink per day." },
    ],
  },
  {
    slug: "green-bowl",
    name: "Green Bowl",
    description: "Salads, bowls, and healthy meals.",
    location: "Engineering Building",
    hours: "10:00 – 17:00",
    offers: [
      { id: "1", title: "Bowl of the day", description: "Discounted bowl with your student ID.", validUntil: "15 Jan" },
    ],
    subscriptions: [
      { id: "1", name: "Lunch plan", price: "900 / month", description: "One bowl per class day." },
    ],
  },
  {
    slug: "food-court",
    name: "Central Food Court",
    description: "Several kitchens in one place.",
    location: "Student Center",
    hours: "09:00 – 20:00",
    offers: [
      { id: "1", title: "Group deal", description: "Four meals for the price of three.", validUntil: "28 Feb" },
    ],
    subscriptions: [],
  },
];
