import type { Subscription } from "../interfaces/subscription";

export const SUBSCRIPTION_DATA: Subscription = {
  id: "subscription-1",
  planName: "Plan 2",
  status: "ACTIVE",

  progress: {
    totalDays: 100,
    remainingDays: 50,
  },

  usage: {
    trainees: {
      used: 50,
      limit: 100,
    },

    coaches: {
      used: 2,
      limit: 5,
    },

    plans: {
      used: 3,
      limit: 5,
    },
  },

  recentTrainees: [
    {
      id: "trainee-1",
      firstName: "Alireza",
      lastName: "Safari",
    },
    {
      id: "trainee-2",
      firstName: "Mohamad",
      lastName: "Taghavy",
    },
    {
      id: "trainee-3",
      firstName: "Amir",
      lastName: "Dalir",
    },
  ],
};