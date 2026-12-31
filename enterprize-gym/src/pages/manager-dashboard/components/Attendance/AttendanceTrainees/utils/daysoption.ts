import type { SelectItem } from "@smilodon/react";
import { toJalaali, jalaaliMonthLength } from "jalaali-js";

const currentYear = toJalaali(new Date()).jy;

export const YEAR_OPTIONS: SelectItem[] = [
    { label: String(currentYear), value: currentYear },
    { label: String(currentYear - 1), value: currentYear - 1 },
];

export const MONTH_OPTIONS: SelectItem[] = [
    { label: "فروردین", value: 1 },
    { label: "اردیبهشت", value: 2 },
    { label: "خرداد", value: 3 },
    { label: "تیر", value: 4 },
    { label: "مرداد", value: 5 },
    { label: "شهریور", value: 6 },
    { label: "مهر", value: 7 },
    { label: "آبان", value: 8 },
    { label: "آذر", value: 9 },
    { label: "دی", value: 10 },
    { label: "بهمن", value: 11 },
    { label: "اسفند", value: 12 },
];

export const getDayOptions = (
    year: number,
    month: number
): SelectItem[] => {

    const daysCount = jalaaliMonthLength(year, month);

    return Array.from({ length: daysCount }, (_, index) => ({
        label: String(index + 1),
        value: index + 1,
    }));
};