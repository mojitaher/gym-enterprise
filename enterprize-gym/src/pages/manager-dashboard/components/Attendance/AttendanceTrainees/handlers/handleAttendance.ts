import type { AttendanceRecord } from "../interfaces/attendanceRecordInterface";

export default function handleAttendance(
  setRecords: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>,
  traineeId: string,
  categoryId: string,
  date: string,
  checked: boolean
) {
  setRecords((previousRecords) => {
    const recordExists = previousRecords.some(
      (record) =>
        record.traineeId === traineeId &&
        record.categoryId === categoryId &&
        record.date === date
    );

    if (recordExists) {
      return previousRecords.map((record) =>
        record.traineeId === traineeId &&
        record.categoryId === categoryId &&
        record.date === date
          ? { ...record, isPresent: checked }
          : record
      );
    }

    return [
      ...previousRecords,
      {
        id: `${categoryId}-${date}-${traineeId}`,
        traineeId,
        categoryId,
        date,
        isPresent: checked,
      },
    ];
  });
}