import { useSearchParams } from "react-router-dom";

export default function Student4() {
  const [searchParams] = useSearchParams();

  const studentName = searchParams.get("studentName");

  return (
    <div>
      <h1>Student Search</h1>
      <p>Kết quả mong đợi: <strong>{studentName}</strong></p>
    </div>
  );
}
