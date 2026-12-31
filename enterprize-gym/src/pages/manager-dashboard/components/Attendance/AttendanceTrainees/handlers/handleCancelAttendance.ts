import type { AttendanceRecord } from "../interfaces/attendanceRecordInterface";

export default function handleCancelAttendance(
  setRecords: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>,
  initialRecords: AttendanceRecord[],
  categoryId: string,
  date: string
) {
  const initialRecordsForDate = initialRecords.filter(
    (record) =>
      record.categoryId === categoryId &&
      record.date === date
  );

  setRecords((previousRecords) => [
    ...previousRecords.filter(
      (record) =>
        record.categoryId !== categoryId ||
        record.date !== date
    ),
    ...initialRecordsForDate,
  ]);
}