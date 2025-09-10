import { useParams } from "react-router-dom";

export default function Student() {
  const { name } = useParams();

  return (
    <div>
      <p>Tên sinh viên nhận được: {name}</p>
    </div>
  );
}
