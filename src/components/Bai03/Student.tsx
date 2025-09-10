import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Student3() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [studentName, setStudentName] = useState(
        searchParams.get("studentName") || ""
    );

    const handleSearch = () => {
        if (studentName.trim()) {
            navigate(`/student?studentName=${studentName.trim()}`);
        }
    };

    return (
        <div>
            <h1>Student Search</h1>
            <input type="text" placeholder="Nhập tên sinh viên"
                value={studentName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setStudentName(e.target.value)
                } />
            <button onClick={handleSearch}>
                Tìm kiếm
            </button>

            {searchParams.get("studentName") && (
                <div>
                    Kết quả tìm kiếm: <strong>{searchParams.get("studentName")}</strong>
                </div>
            )}
        </div>
    );
}