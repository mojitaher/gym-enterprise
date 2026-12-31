import type { PLAN_INTERFACE } from "../../../../../entities/planCard/ui/interfaces/planInterface";

export interface TraineeDetail {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  phone: string;
  fitnessLevel: string;
  membershipDate: string;
  membershipStatus: "Active" | "Expired" | "Pending";
  avatar?:string;
  plans: PLAN_INTERFACE[];
}