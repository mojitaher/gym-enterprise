import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import  { Button } from "../../../../shared/ui/atoms/button/button";
import { Search } from "../../../../shared/ui/molcoule/search/search";
import { SquareCard } from "../../../../shared/ui/molcoule/squareCard/squareCard";
import { removeSpaces } from "../../../../shared/utils/string.utils";
import { ATTENDANCE_DATA } from "./mockData/attendanceMockData";
import Classes from './styles/attendance.module.css'

export default function Attendance() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const selectedDate = searchParams.get("date");

    const [searchQuery, setSearchQuery] = useState("");

    const normalizedQuery = removeSpaces(
        searchQuery.toLowerCase()
    );

    const filteredCategories = ATTENDANCE_DATA.filter((category) =>
        removeSpaces(category.title.toLowerCase()).includes(
            normalizedQuery
        )
    );

    const handleSearch = (query: string) => {
        setSearchQuery(query);
    };

    const handleAttendance = (id: string) => {
        const basePath = `/dashboard/manager/attendance/${id}`;

        navigate(
            selectedDate
                ? `${basePath}?date=${selectedDate}`
                : basePath
        );
    };

    const handlePreviousDays = () => {
        navigate("/dashboard/manager/attendance/previous-days");
    };

    return (
        <section className={Classes.attendance}>
            <header className={Classes.header}>

                <div className={Classes.searchContainer} dir="ltr">
                    <Search
                        placeholder="...جستجوی دسته‌بندی"
                        value={searchQuery}
                        onChange={handleSearch}
                        onSearch={handleSearch}
                    />
                </div>

                {!selectedDate && (
                    <Button
                        size="large"
                        variant="secondary"
                        onClick={handlePreviousDays}
                        className={Classes.previousDays}
                    >
                        Previous Days
                    </Button>
                )}

            </header>

            <div className={Classes.categories}>
                {filteredCategories.length > 0 ? (
                    filteredCategories.map((category) => (
                        <SquareCard
                            key={category.id}
                            text={category.title}
                            className={Classes.squareCard}
                            onClick={() => handleAttendance(category.id)}
                        />
                    ))
                ) : (
                    <p className={Classes.emptyMessage}>
                        دسته‌بندی موردنظر یافت نشد
                    </p>
                )}
            </div>
        </section>
    );
}