import { useState } from "react";
import api from "../services/api";

export default function TrackOrder() {
  const [id, setId] = useState("");
  const [order, setOrder] = useState(null);

  const track = () => {
    api.get(`/orders/${id}`).then(res => setOrder(res.data));
  };

  return (
    <div>
      <h2>Track Order</h2>
      <input placeholder="Order ID" onChange={e=>setId(e.target.value)}/>
      <button onClick={track}>Track</button>
      {order && <p>Status: {order.status}</p>}
    </div>
  );
}
