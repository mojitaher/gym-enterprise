import type { AttendanceCategory } from "../interfaces/attendanceInterface";

export const ATTENDANCE_DATA: AttendanceCategory[] = [
  {
    id: "yoga",
    title: "Yoga",
    planName: "Yoga Beginner",
    coachName: "Sara Ahmadi",
    days: ["Saturday", "Monday", "Wednesday"],
    startTime: "08:00",
    endTime: "09:00",
    traineesCount: 18,
  },
  {
    id: "pilates",
    title: "Pilates",
    planName: "Pilates Advanced",
    coachName: "Maryam Karimi",
    days: ["Sunday", "Tuesday", "Thursday"],
    startTime: "10:00",
    endTime: "11:00",
    traineesCount: 14,
  },
  {
    id: "bodybuilding",
    title: "Bodybuilding",
    planName: "Bodybuilding General",
    coachName: "Ali Mohammadi",
    days: ["Saturday", "Monday", "Wednesday"],
    startTime: "16:00",
    endTime: "17:30",
    traineesCount: 25,
  },
  {
    id: "kids-yoga",
    title: "Kids Yoga",
    planName: "Kids Yoga",
    coachName: "Neda Hosseini",
    days: ["Sunday", "Tuesday"],
    startTime: "17:00",
    endTime: "18:00",
    traineesCount: 10,
  },
  
];