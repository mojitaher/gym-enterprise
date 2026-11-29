import { MANAGER_DASHBOARD_COMPONENT_ENUM } from "../enums/ManagerDashboardComponentEnum";

import Subscription from "../components/SubscriptionStatues/Subscriptions";
import Attendance from "../components/Attendance/attendance";
import Trainees from "../components/trainees/trainees";
import Plans from "../components/Plans/plans";
import GymProfile from "../components/GymProfile/gymprofile";
import Coaches from "../components/Coaches/coaches";
import Report from "../components/Reports/Reports";

export const MANAGER_DASHBOARD_COMPONENTS = {
  [MANAGER_DASHBOARD_COMPONENT_ENUM.SUBSCRIPTIONSTATUS]: Subscription,
  [MANAGER_DASHBOARD_COMPONENT_ENUM.ATTENDANCE]: Attendance,
  [MANAGER_DASHBOARD_COMPONENT_ENUM.TRAINEES]: Trainees,
  [MANAGER_DASHBOARD_COMPONENT_ENUM.PLANS]: Plans,
  [MANAGER_DASHBOARD_COMPONENT_ENUM.GYM_PROFILE]: GymProfile,
  [MANAGER_DASHBOARD_COMPONENT_ENUM.COACHES]: Coaches,
  [MANAGER_DASHBOARD_COMPONENT_ENUM.REPORT]: Report,
} as const;