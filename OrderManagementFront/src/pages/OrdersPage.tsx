import { useEffect, useState } from "react";
import api from "../services/api";
import { OrderForm } from "../components/OrderForm";
import { OrderTable } from "../components/OrderTable";
import { OrderDetails } from "../components/OrderDetails";
import type { Order } from "../types/order";

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);

  async function loadOrders() {
    const res = await api.get("/orders");
    setOrders(res.data);
  }

  useEffect(() => {
    loadOrders();
  }, []);

  function handleEditSelect(order: Order) {
    setEditingOrder(order);
  }

  function handleFormSaved() {
    setEditingOrder(null);
    loadOrders();
  }

  async function handleDelete(id: string) {
    if (!confirm("Deseja realmente excluir este pedido?")) return;

    try {
      await api.delete(`/orders/${id}`);
      loadOrders();
    } catch (error) {
      console.error("Erro ao deletar pedido:", error);
      alert("Não foi possível excluir o pedido.");
    }
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-blue-600 text-white py-4 shadow-md">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold">Gestão de Pedidos</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <OrderForm
          orderToEdit={editingOrder}
          onEditComplete={handleFormSaved}
          onOrderCreated={loadOrders}
        />

        <OrderTable
          orders={orders}
          onSelect={setSelectedOrder}
          onRefresh={loadOrders}
          onEditSelect={handleEditSelect}
          onDelete={handleDelete}
        />

        <OrderDetails
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      </main>
    </div>
  );
}
