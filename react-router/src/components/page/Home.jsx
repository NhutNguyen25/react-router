import { Link } from "react-router-dom";

function Home() {

  const product = [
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
  ]

  return(
    <div>
      <h1>Home Page</h1>
      <h1>Product List</h1>
      {
      product.map((item) => (
        <div key={item.id}>
          <h2>{item.name}</h2>
          <Link to={`/product/${item.id}`}>View Details</Link>
        </div>
     ))}
    </div>
  );
}

export default Home;