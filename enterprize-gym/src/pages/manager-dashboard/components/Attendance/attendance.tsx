
import { ATTENDANCE_DATA } from "./mockData/attendanceMockData";


import Classes from "./styles/attendance.module.css";
import { SquareCard } from "../../../../shared/ui/molcoule/squareCard/squareCard";
import handlePreviousDays from "./handlers/handlePreviousDays";
import handleAttendance from "./handlers/handleAttendance";
import { Button } from "../../../../shared/ui/atoms/button/button";
import backIcon from '../../../../assets/icons/backIcon.svg'

export default function Attendance() {

  return (
    <section className={Classes.attendance}>
      <header className={Classes.header}>

        <Button
        size="large"
        variant="secondary"
          onClick={handlePreviousDays}
          endIcon={<img src={backIcon}></img>}
          className={Classes.previousDays}
        >
          Previous Days
        </Button>
      </header>

      <div className={Classes.categories}>
        {ATTENDANCE_DATA.map((category) => (
          <SquareCard
          key={category.id}
            text={category.title}
            className={Classes.squareCard}
            onClick={()=>handleAttendance(category.title)}
          />
        ))}
      </div>
    </section>
  );
}