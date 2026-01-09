import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../store/slices/productsSlice";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const { loading, error } = useSelector(state => state.products);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(addProduct({ name, price, stock }));
    if (result.meta.requestStatus === "fulfilled") {
      setName(""); setPrice(""); setStock("");
      alert("Product added successfully");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Product</h2>
      {error && <p style={{color: "red"}}>{JSON.stringify(error)}</p>}
      <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
      <input type="number" placeholder="Stock" value={stock} onChange={e => setStock(e.target.value)} required />
      <button type="submit" disabled={loading}>{loading ? "Adding..." : "Add Product"}</button>
    </form>
  );
}
