import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const load = () => {
    api.get("/admin/orders").then(res => setOrders(res.data));
  };

  useEffect(load, []);

  const deliver = (id) => {
    api.put(`/admin/orders/${id}`).then(load);
  };

  return (
    <div>
      <h2>Admin Orders</h2>
      {orders.map(o => (
        <div key={o.id}>
          {o.productName} - {o.status}
          {o.status === "Pending" && (
            <button onClick={()=>deliver(o.id)}>Deliver</button>
          )}
        </div>
      ))}
    </div>
  );
}
