export interface AttendanceCategory {
  id: string;
  title: string;
  planName: string;
  coachName: string;
  days: string[];
  startTime: string;
  endTime: string;
  traineesCount: number;
}