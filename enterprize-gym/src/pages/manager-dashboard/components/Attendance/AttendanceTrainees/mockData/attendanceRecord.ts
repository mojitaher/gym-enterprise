import type { AttendanceRecord } from "../interfaces/attendanceRecordInterface";

export const ATTENDANCE_RECORDS: AttendanceRecord[] = [
  // Yoga - 1405/10/09
  {
    id: "1",
    traineeId: "1",
    categoryId: "yoga",
    date: "1405-10-09",
    isPresent: true,
  },
  {
    id: "2",
    traineeId: "2",
    categoryId: "yoga",
    date: "1405-10-09",
    isPresent: false,
  },
  {
    id: "3",
    traineeId: "3",
    categoryId: "yoga",
    date: "1405-10-09",
    isPresent: true,
  },
  {
    id: "4",
    traineeId: "4",
    categoryId: "yoga",
    date: "1405-10-09",
    isPresent: false,
  },

  // Yoga - 1405/10/08
  {
    id: "5",
    traineeId: "1",
    categoryId: "yoga",
    date: "1405-10-08",
    isPresent: false,
  },
  {
    id: "6",
    traineeId: "2",
    categoryId: "yoga",
    date: "1405-10-08",
    isPresent: true,
  },

  // Pilates - 1405/10/09
  {
    id: "7",
    traineeId: "5",
    categoryId: "pilates",
    date: "1405-10-09",
    isPresent: true,
  },
  {
    id: "8",
    traineeId: "6",
    categoryId: "pilates",
    date: "1405-10-09",
    isPresent: false,
  },
  {
    id: "9",
    traineeId: "7",
    categoryId: "pilates",
    date: "1405-10-09",
    isPresent: true,
  },
];