import { useParams, useSearchParams } from "react-router-dom";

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
  const [searchParams, setSearchParams] = useSearchParams();

  const color = searchParams.get("color") || "No color";
  const size = searchParams.get("size") || "No size";
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <div>
      <h1>Product Detail Page</h1>

      <h2>Product ID: {id}</h2>
      <h2>Product Name: {product.name}</h2>
      <h2>Color: {color}</h2>
      <h2>Size: {size}</h2>

      <button onClick={() => setSearchParams({ color: "red", size: "m" })}>
        Set Red - M
      </button>
    </div>
  );
}

export default ProductDetail;
