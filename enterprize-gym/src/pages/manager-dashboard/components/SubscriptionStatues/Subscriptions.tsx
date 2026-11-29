
import Classes from "./style/subscription.module.css";

import { SUBSCRIPTION_DATA } from "./mockData/subscriptionData";
import { SUBSCRIPTION_USAGE_ITEMS } from "./constants/subscriptionUsageItems";

import { getProgressPercentage } from "./helper/getProgressPercentage";

import GymPerformanceChart from "../../../superadmin-dashboard/components/analytic/components/GymPerformanceChart";

import { Button } from "../../../../shared/ui/atoms/button/button";

import heartIcon from "../../../../assets/icons/heart.svg";
import addIcon from "../../../../assets/icons/add.svg";
import { useNavigate } from "react-router-dom";
export default function Subscriptions() {
  const { planName, progress, usage, recentTrainees } =
    SUBSCRIPTION_DATA;

  const progressPercentage = getProgressPercentage(progress);
const navigate=useNavigate()
  return (
    <section className={Classes.subscription}>
      <div className={Classes.progressSection}>
        <div className={Classes.progressInfo}>
          <span>{planName}</span>
          <span>{progress.remainingDays} Days Left</span>
        </div>

        <div
          className={Classes.progressTrack}
          role="progressbar"
          aria-valuenow={Math.round(progressPercentage)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={Classes.progressValue}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <div className={Classes.content}>
        <article className={Classes.planCard}>
          <h3 className={Classes.cardTitle}>{planName}</h3>

          <div className={Classes.planDetails}>
            <div className={Classes.chartWrapper}>
              <GymPerformanceChart
                data={{
                  active: usage.trainees.used,
                  inactive:
                    usage.trainees.limit - usage.trainees.used,
                }}
              />
            </div>

            <div className={Classes.usageList}>
              {SUBSCRIPTION_USAGE_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className={Classes.usageItem}
                >
                  <span className={Classes.usageLabel}>
                    {item.label}:
                  </span>

                  <span className={Classes.usageValue}>
                    {usage[item.id].used}/{usage[item.id].limit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className={Classes.traineesCard}>
          <h3 className={Classes.cardTitle}>Last Trainees</h3>

          <div className={Classes.traineesList}>
            {recentTrainees.map((trainee) => (
              <p
                key={trainee.id}
                className={Classes.traineeName}
              >
                {trainee.firstName} {trainee.lastName}
              </p>
            ))}
          </div>

          <button
            type="button"
            className={Classes.seeMoreButton}
            onClick={()=>navigate('trainees')}
          >
            See more
          </button>
        </article>
      </div>

      <div className={Classes.actions}>
        <Button
          variant="primary"
          size="large"
          startIcon={<img src={heartIcon} alt="" />}
          className="w-full"
        >
          Renewal
        </Button>

        <Button
          variant="secondary"
          size="large"
          startIcon={<img src={addIcon} alt="" />}
          className="w-full"
        >
          Upgrade
        </Button>
      </div>
    </section>
  );
}
