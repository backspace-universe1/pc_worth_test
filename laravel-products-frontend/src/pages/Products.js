import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/slices/productsSlice";

export default function Products() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{color: "red"}}>{JSON.stringify(error)}</p>;

  return (
    <div>
      <h2>Products</h2>
      <table border="1">
        <thead>
          <tr><th>Name</th><th>Price</th><th>Stock</th></tr>
        </thead>
        <tbody>
          {list.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
