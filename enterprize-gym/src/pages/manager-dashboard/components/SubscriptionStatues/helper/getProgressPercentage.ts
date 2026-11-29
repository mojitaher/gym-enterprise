import type { SubscriptionProgress } from "../interfaces/subscriptionProgress";

export const getProgressPercentage = ({
  totalDays,
  remainingDays,
}: SubscriptionProgress): number => {
  if (totalDays <= 0) return 0;

  return ((totalDays - remainingDays) / totalDays) * 100;
};