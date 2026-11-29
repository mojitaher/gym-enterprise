import { CHIPS_ENUMS } from "../../../shared/ui/atoms/chips/enums/chipsEnums";

import { MANAGER_DASHBOARD_COMPONENT_ENUM } from "../enums/ManagerDashboardComponentEnum";

export const MANAGER_DASHBOARD_BADGES = [
  {
    key: MANAGER_DASHBOARD_COMPONENT_ENUM.SUBSCRIPTIONSTATUS,
    label: "Subscription Status",
    icon: CHIPS_ENUMS.SUBSCRIPTIONSTATUS,
  },
  {
    key: MANAGER_DASHBOARD_COMPONENT_ENUM.ATTENDANCE,
    label: "Attendance",
    icon: CHIPS_ENUMS.ATTENDANCE,
  },
  {
    key: MANAGER_DASHBOARD_COMPONENT_ENUM.TRAINEES,
    label: "Trainees",
    icon: CHIPS_ENUMS.TRAINEES,
  },
  {
    key: MANAGER_DASHBOARD_COMPONENT_ENUM.PLANS,
    label: "Plans",
    icon: CHIPS_ENUMS.PLANS,
  },
  {
    key: MANAGER_DASHBOARD_COMPONENT_ENUM.GYM_PROFILE,
    label: "Gym Profile",
    icon: CHIPS_ENUMS.GYMPROFILE,
  },
  {
    key: MANAGER_DASHBOARD_COMPONENT_ENUM.COACHES,
    label: "Coaches",
    icon: CHIPS_ENUMS.COACHES,
  },
  {
    key: MANAGER_DASHBOARD_COMPONENT_ENUM.REPORT,
    label: "Report a problem",
    icon: CHIPS_ENUMS.REPORTS,
  },
] as const;