import clsx from "clsx";
import Classes from "./styles/planCard.module.css";
import type PLAN_CARD_PROPS_INTERFACE from "./interfaces/planCardPropsInterface";
import { Button } from "../../../shared/ui/atoms/button/button";
import PlanDelete from '../../../assets/icons/planDelete.svg'
import activityIcon from '../../../assets/icons/activity.svg'
import { ACTIVITY_STATUS_ENUM } from "./enums/activityStatusEnums";



export const PlanCard = ({
  title,
  coach,
  session,
  present,
  absent,
  month,
  onDelete,
  onSubmit,
  className,
  children,
  status,
  startIcon,
  endIcon,
  BtnText
}: PLAN_CARD_PROPS_INTERFACE) => {


  return (
    <div className={clsx(Classes.planCard, className)}>
      <div className={Classes.topSection}>
        
        <div className={Classes.header}>
          <h3 className={Classes.title}>{title}</h3>
        </div>

        <div className={Classes.actions}>
          <span className={Classes.month}>{month}</span>
          <span
  className={clsx(
    Classes.status,
    status === ACTIVITY_STATUS_ENUM.ACTIVE ? Classes.active : Classes.deactive
  )}
  title={status}
  aria-label={status}
/>

          <img
            src={activityIcon}
            alt="Activity"
            aria-hidden="true"
            className={Classes.placeholderIcon}
          />

          <button
            className={Classes.iconButton}
            onClick={onDelete}
            aria-label="Delete"
          >
            <img
              src={PlanDelete}
              alt="Delete"
              aria-hidden="true"
              className={Classes.placeholderIcon}
            />
          </button>

          {children}
        </div>
      </div>

      <div className={Classes.separator} />

      <div className={Classes.bottomSection}>
        <div className={Classes.stats}>
          <div className={Classes.statItem}>
            <span className={Classes.statLabel}>Coach:{coach}</span>
          </div>
          <div className={Classes.statItem}>
            <span className={Classes.statLabel}>Session:{session}</span>
          </div>
          <div className={Classes.statItem}>
            <span className={Classes.statLabel}>Present:{present}</span>
          </div>
          <div className={Classes.statItem}>
            <span className={Classes.statLabel}>Absent:{absent}</span>
          </div>
        </div>

        
        <div className={Classes.submitButton}>
          {BtnText &&
          <Button variant="secondary" size="large" startIcon={startIcon} endIcon={endIcon} onClick={onSubmit}>{BtnText}</Button>}
        </div>
      </div>
    </div>
  );
};
