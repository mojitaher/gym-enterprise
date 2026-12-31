import type { Trainee } from "../interfaces/attendanceTraineesInterfaces";
import type { AttendanceRecord } from "../interfaces/attendanceRecordInterface";

export default async function handleSubmitAttendance(
  categoryId: string,
  date: string,
  trainees: Trainee[],
  records: AttendanceRecord[]
) {
  const attendanceData = trainees
    .filter((trainee) => trainee.categoryId === categoryId)
    .map((trainee) => {
      const record = records.find(
        (item) =>
          item.traineeId === trainee.id &&
          item.categoryId === categoryId &&
          item.date === date
      );

      return {
        traineeId: trainee.id,
        isPresent: record?.isPresent ?? false,
      };
    });

  console.log({
    categoryId,
    date,
    attendance: attendanceData,
  });
}