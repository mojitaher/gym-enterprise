import { Outlet, useLocation, useNavigate } from "react-router-dom";

import DashboardLayout from "../../shared/ui/organisms/Dashbord/dashbordLayout";
import { Chip } from "../../shared/ui/atoms/chips/chip";

import { MANAGER_DASHBOARD_COMPONENT_ENUM } from "./enums/ManagerDashboardComponentEnum";

import { MANAGER_DASHBOARD_BADGES } from "./constants/ManagerDashboardBadges";

import Classes from "./style/ManagerDashboard.module.css";

const SIDEBAR_PATHS = {
  [MANAGER_DASHBOARD_COMPONENT_ENUM.SUBSCRIPTIONSTATUS]:
    "/dashboard/manager",

  [MANAGER_DASHBOARD_COMPONENT_ENUM.ATTENDANCE]:
    "/dashboard/manager/attendance",

  [MANAGER_DASHBOARD_COMPONENT_ENUM.TRAINEES]:
    "/dashboard/manager/trainees",

  [MANAGER_DASHBOARD_COMPONENT_ENUM.PLANS]:
    "/dashboard/manager/plans",

  [MANAGER_DASHBOARD_COMPONENT_ENUM.GYM_PROFILE]:
    "/dashboard/manager/gym-profile",

  [MANAGER_DASHBOARD_COMPONENT_ENUM.COACHES]:
    "/dashboard/manager/coaches",

  [MANAGER_DASHBOARD_COMPONENT_ENUM.REPORT]:
    "/dashboard/manager/reports",
};

export default function ManagerDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentTab =
    location.pathname === "/dashboard/manager"
      ? MANAGER_DASHBOARD_COMPONENT_ENUM.SUBSCRIPTIONSTATUS
      : Object.entries(SIDEBAR_PATHS).find(
          ([, path]) =>
            path !== "/dashboard/manager" &&
            (location.pathname === path ||
              location.pathname.startsWith(`${path}/`))
        )?.[0];

  return (
    <DashboardLayout
      header={
        <div className={Classes.header}>
          <h1 className={Classes.headerTitle}>
            پنل منیجر
          </h1>
        </div>
      }
      sidebar={
        <nav className={Classes.chipContainer}>
          {MANAGER_DASHBOARD_BADGES.map((badge) => (
            <Chip
              key={badge.key}
              iconName={badge.icon}
              onClick={() => navigate(SIDEBAR_PATHS[badge.key])}
              className={
                currentTab === badge.key
                  ? Classes.chipActive
                  : Classes.chipInactive
              }
            >
              {badge.label}
            </Chip>
          ))}
        </nav>
      }
    >
      <div className={Classes.componentContainer}>
        <Outlet />
      </div>
    </DashboardLayout>
  );
}