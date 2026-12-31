import { useParams, useNavigate } from "react-router-dom";

import { Avatar } from "../../../../../shared/ui/atoms/avatar/avatar";
import { Button } from "../../../../../shared/ui/atoms/button/button";


import Classes from "../styles/trainees.module.css";

import phoneIcon from "../../../../../assets/icons/phone.svg";
import subscriptionIcon from "../../../../../assets/icons/subscription.svg";
import trophyIcon from "../../../../../assets/icons/trophy.svg";
import profileDelete from "../../../../../assets/icons/deleteUser.svg";
import { TRAINEES_DETAIL_DATA } from "../mockData/traineeDetailMockData";
import { PlanCard } from "../../../../../entities/planCard/ui/planCard";

export default function TraineeDetails() {
  const { traineeId } = useParams();
  const navigate = useNavigate();

  const member = TRAINEES_DETAIL_DATA.find(
    (trainee) => trainee.id === traineeId
  );

  if (!member) {
    return (
      <section className={Classes.container}>
        <p className={Classes.emptyMessage}>
          Trainee not found
        </p>

        <Button
          variant="secondary"
          size="large"
          onClick={() => navigate("/dashboard/manager/trainees")}
        >
          Back to Trainees
        </Button>
      </section>
    );
  }

  return (
    <section className={Classes.container} dir="ltr">
      <div className={Classes.profileCard}>
        <header className={Classes.profileHeader}>
          <div className={Classes.profileIdentity}>
            <Avatar
              size="small"
              src={member.avatar}
              alt={`${member.firstName} ${member.lastName}`}
            />

            <div className={Classes.profileHeading}>
              <h2 className={Classes.profileName}>
                {member.firstName} {member.lastName}
              </h2>

              <span className={Classes.profileAge}>
                Age: {member.age}
              </span>
            </div>
          </div>

          <button
            type="button"
            className={Classes.profileUserIcon}
            aria-label="Delete trainee"
            title="Delete trainee"
          >
            <img src={profileDelete} alt="delete" />
          </button>
        </header>

        <div className={Classes.profileDetails}>
          <div className={Classes.profileDetail}>
            <img src={phoneIcon} alt="" />
            <span>{member.phone}</span>
          </div>

          <div className={Classes.profileDetail}>
            <img src={subscriptionIcon} alt="" />
            <span>
              Fitness Level: {member.fitnessLevel}
            </span>
          </div>

          <div className={Classes.profileDetail}>
            <img src={trophyIcon} alt="" />
            <span>
              Membership Date: {member.membershipDate}
            </span>
          </div>

          <div className={Classes.membershipStatus}>
            <span>Membership Status:</span>

            <span>
              {member.membershipStatus}
            </span>
          </div>
        </div>
        
      </div>
      <Button size="large" variant="primary" className={Classes.promoteButton}>
Promote to coach
        </Button>

      <div className={Classes.plansSection}>
  <div className={Classes.plansHeader}>
    <h3 className={Classes.plansTitle}>
      Trainee Plans
    </h3>

    <button
      type="button"
      className={Classes.addPlanButton}
      aria-label="Add trainee plan"
      onClick={() => {
        // Add plan handler
      }}
    >
      +
    </button>
  </div>

  {member.plans.length > 0 ? (
    <div className={Classes.plansList}>
      {member.plans.map((plan) => (
        <PlanCard
          key={plan.id}
          title={plan.title}
          month={plan.month}
          coach={plan.coach}
          session={plan.session}
          present={plan.present}
          absent={plan.absent}
          status={plan.status}
          className={Classes.traineePlanCard}
          BtnText="View Plans"
        />
      ))}
    </div>
  ) : (
    <p className={Classes.emptyMessage}>
      No plans found
    </p>
  )}
</div>
    </section>
  );
}