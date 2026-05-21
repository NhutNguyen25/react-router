import { useParams } from "react-router-dom";

function ProductDetail() {

  // Lấy params từ URL
  const { id } = useParams();

  return (
    <div>
      <h1>Product Detail Page</h1>

      <h2>Product ID: {id}</h2>
    </div>
  );
}

export default ProductDetail;