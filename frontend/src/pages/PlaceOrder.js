import { useState } from "react";
import api from "../services/api";

export default function PlaceOrder() {
  const [form, setForm] = useState({});
  const [orderId, setOrderId] = useState("");

  const submit = () => {
    api.post("/orders", form).then(res => setOrderId(res.data.orderId));
  };

  return (
    <div>
      <h2>Place Order</h2>
      <input placeholder="Product" onChange={e=>setForm({...form,productName:e.target.value})}/>
      <input placeholder="Quantity" onChange={e=>setForm({...form,quantity:e.target.value})}/>
      <input placeholder="Name" onChange={e=>setForm({...form,buyerName:e.target.value})}/>
      <input placeholder="Address" onChange={e=>setForm({...form,address:e.target.value})}/>
      <button onClick={submit}>Order</button>
      {orderId && <p>Order ID: {orderId}</p>}
    </div>
  );
}
