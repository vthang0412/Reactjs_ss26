import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams()

  return (
    <div>
      <p>ID nhận được: {id}</p>
    </div>
  );
}
