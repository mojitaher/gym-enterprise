import type { SubscriptionUsageItem } from "./subscriptionUsageItem";

export interface SubscriptionUsage {
  trainees: SubscriptionUsageItem;
  coaches: SubscriptionUsageItem;
  plans: SubscriptionUsageItem;
}