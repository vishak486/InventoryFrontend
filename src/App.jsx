import { useState } from 'react'
import axios from "axios";
import './App.css'

function App() {

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const qty = Number(quantity);

    if (!trimmedName) {
      return setStatus({ type: "danger", text: "Item name is required" });
    }
    if (!Number.isInteger(qty) || qty <= 0) {
      return setStatus({ type: "danger", text: "Quantity must be a positive whole number" });
    }

    axios
      .post("https://inventorybackend-dctk.onrender.com/items", { name: trimmedName, quantity: qty })
      .then((response) => {
        setStatus({ type: "success", text: response.data.message });
        setName("");
        setQuantity("");
      })
      .catch((error) => {
        setStatus({ type: "danger", text: error.response?.data?.message || "Server not reachable" });
      });
  };


  return (
    <>
       <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-8 col-md-6 col-lg-4">
          <h3 className="mb-4">Add Inventory Item</h3>

          {status.text && <div className={`alert alert-${status.type}`}>{status.text}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="name" className="form-label">Item name</label>
            <input id="name" className="form-control mb-3" value={name} onChange={(e) => setName(e.target.value)} />

            <label htmlFor="quantity" className="form-label">Quantity</label>
            <input id="quantity" type="number" className="form-control mb-3" value={quantity} onChange={(e) => setQuantity(e.target.value)} />

            <button type="submit" className="btn btn-primary w-100">Add Item</button>
          </form>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
