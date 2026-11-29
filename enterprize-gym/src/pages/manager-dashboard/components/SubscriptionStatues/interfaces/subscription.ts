import type { SubscriptionUsage } from "./subscriptionUsage";
import type { SubscriptionProgress } from "./subscriptionProgress";
import type { RecentTrainee } from "./recentTrainee";

export interface Subscription {
  id: string;
  planName: string;
  status: "ACTIVE" | "EXPIRED" | "CANCELED";

  progress: SubscriptionProgress;

  usage: SubscriptionUsage;

  recentTrainees: RecentTrainee[];
}