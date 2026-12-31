
import { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import Classes from "../styles/attendanceDetails.module.css";

import { TRAINEES_DATA } from "../mockData/attendanceTraineeMockData";

import { Button } from "../../../../../../shared/ui/atoms/button/button";
import { Checkbox } from "../../../../../../shared/ui/atoms/checkbox/checkbox";
import { ListItem } from "../../../../../../shared/ui/molcoule/listItem/listItem";
import { Search } from "../../../../../../shared/ui/molcoule/search/search";
import { removeSpaces } from "../../../../../../shared/utils/string.utils";

import handleAttendance from "../handlers/handleAttendance";
import handleCancelAttendance from "../handlers/handleCancelAttendance";
import handleSubmitAttendance from "../handlers/handleSubmitAttendance";

import type { AttendanceRecord } from "../interfaces/attendanceRecordInterface";
import { ATTENDANCE_RECORDS } from "../mockData/attendanceRecord";
import { toJalaali } from "jalaali-js";

export default function AttendanceDetails() {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();

 const today = toJalaali(new Date());

const currentDate = [
  today.jy,
  String(today.jm).padStart(2, "0"),
  String(today.jd).padStart(2, "0"),
].join("-");

  const selectedDate = searchParams.get("date") ?? currentDate;

  const [records, setRecords] = useState<AttendanceRecord[]>(
    ATTENDANCE_RECORDS
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const trainees = TRAINEES_DATA
    .filter((trainee) => trainee.categoryId === categoryId)
    .map((trainee) => {
      const record = records.find(
        (item) =>
          item.traineeId === trainee.id &&
          item.categoryId === categoryId &&
          item.date === selectedDate
      );

      return {
        ...trainee,
        isPresent: record?.isPresent ?? false,
      };
    });

  const filteredTrainees = trainees.filter((trainee) =>
    removeSpaces(
      `${trainee.firstName} ${trainee.lastName}`.toLowerCase()
    ).includes(removeSpaces(searchQuery.toLowerCase()))
  );

  const handleChange = (id: string, checked: boolean) => {
    if (!categoryId || isLoading) return;

    handleAttendance(
      setRecords,
      id,
      categoryId,
      selectedDate,
      checked
    );
  };

  const handleCancel = () => {
    if (!categoryId) return;

    handleCancelAttendance(
      setRecords,
      ATTENDANCE_RECORDS,
      categoryId,
      selectedDate
    );

    setSearchQuery("");
  };

  const handleSubmit = async () => {
    if (!categoryId) return;

    setIsLoading(true);

    try {
      await handleSubmitAttendance(
        categoryId,
        selectedDate,
        TRAINEES_DATA,
        records
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className={Classes.container}>
      <div className={Classes.searchContainer} dir="ltr">
        <Search
          placeholder="Search..."
          value={searchQuery}
          onChange={setSearchQuery}
          onSearch={setSearchQuery}
        />
      </div>

      <div className={Classes.traineesList}>
        {filteredTrainees.length > 0 ? (
          filteredTrainees.map((trainee) => (
            <ListItem
              key={trainee.id}
              avatar={trainee.avatar}
              username={`${trainee.firstName} ${trainee.lastName}`}
              className={Classes.traineeInfo}
              onClick={() =>
                handleChange(trainee.id, !trainee.isPresent)
              }
            >
              <Checkbox
                shape="square"
                checked={trainee.isPresent}
                disabled={isLoading}
                onChange={(checked) =>
                  handleChange(trainee.id, checked)
                }
              />
            </ListItem>
          ))
        ) : (
          <p className={Classes.emptyMessage}>
            No trainees found
          </p>
        )}
      </div>

      <div className={Classes.actions}>
        <Button
          variant="secondary"
          size="large"
          onClick={handleCancel}
          disabled={isLoading}
          className={Classes.cancelButton}
        >
          Cancel
        </Button>

        <Button
          variant="primary"
          size="large"
          onClick={handleSubmit}
          disabled={isLoading}
          className={Classes.submitButton}
        >
          Submit
        </Button>
      </div>
    </section>
  );
}
