import { useState } from "react";

import SingleDropdown from "../../../../../../shared/ui/molcoule/dropdaown/singleDropdown";
import { Button } from "../../../../../../shared/ui/atoms/button/button";

import {
    YEAR_OPTIONS,
    MONTH_OPTIONS,
    getDayOptions,
} from "../utils/daysoption";
import backSqureIcon from '../../../../../../assets/icons/backSquare.svg'

import Classes from "../styles/attendanceDetails.module.css";
import { useNavigate } from "react-router-dom";

export default function PreviousDays() {
    const navigate=useNavigate()

    const [year, setYear] = useState<number>();
    const [month, setMonth] = useState<number>();
    const [day, setDay] = useState<number>();

    const dayOptions = year && month
        ? getDayOptions(year, month)
        : [];
        const handleTodayAttendanceBtn=()=>{
            navigate('/dashboard/manager/attendance')
        }
const handleViewAttendance = () => {
  if (!year || !month || !day) return;

  const date = [
    year,
    String(month).padStart(2, "0"),
    String(day).padStart(2, "0"),
  ].join("-");

  navigate(`/dashboard/manager/attendance?date=${date}`);
};
    return (
        <div className={Classes.container} dir="ltr">

            <h3 className={Classes.dateTitle}>
                Select Your Date
            </h3>

            <div className={Classes.dateDropdowns}>

           <SingleDropdown
                        items={YEAR_OPTIONS}
                        value={year}
                        placeholder="What Year??!"
                        onChange={(value) => {
                            if (typeof value !== "number") return;
    
                            setYear(value);
                            setDay(undefined);
                        }}
                        className="w-35"
                    />

                <SingleDropdown
                    items={MONTH_OPTIONS}
                    value={month}
                    placeholder="What Month??!"
                    onChange={(value) => {
                        if (typeof value !== "number") return;
                        
                        setMonth(value);
                        setDay(undefined);
                    }}
                    className="w-35"
                />

                    
                     <SingleDropdown
                items={dayOptions}
                value={day}
                placeholder="what Day??!"
                disabled={!year || !month}
                onChange={(value) => {
                    if (typeof value !== "number") return;
                    
                    setDay(value);
                }}
                className="w-35"
            />

            </div>

            <div className={Classes.dateActions}>
<Button size="large" variant="secondary" onClick={handleTodayAttendanceBtn}>
                    Today Attendance
                </Button>
                <Button size="large" variant="primary" endIcon={<img src={backSqureIcon} alt="backsquare"></img> } disabled={!year||!month||!day} onClick={handleViewAttendance}>
                    View Attendance
                </Button>

                

            </div>

        </div>
    );
}