import { useParams } from "react-router-dom";

function ProductDetail() {
  const products = [
    {
      id: 1,
      name: "Product 1",
    },
    {
      id: 2,
      name: "Product 2",
    },
    {
      id: 3,
      name: "Product 3",
    },
  ];

  // Lấy params từ URL
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <div>
      <h1>Product Detail Page</h1>

      <h2>Product ID: {id}</h2>
      <h2>Product Name: {product.name}</h2>
    </div>
  );
}

export default ProductDetail;
