import { useState, useEffect } from "react";
import api from "../services/api";
import { OrderStatus } from "../types/order";
import type { Order } from "../types/order";


export function OrderForm({
  orderToEdit,
  onOrderCreated,
  onEditComplete
}: {
  orderToEdit?: Order | null;
  onOrderCreated?: () => void;
  onEditComplete?: () => void;
}) {
  const [cliente, setCliente] = useState(orderToEdit?.cliente || "");
  const [produto, setProduto] = useState(orderToEdit?.produto || "");
  const [valor, setValor] = useState(orderToEdit?.valor.toString() || "");

  useEffect(() => {
    if (orderToEdit) {
      setCliente(orderToEdit.cliente);
      setProduto(orderToEdit.produto);
      setValor(orderToEdit.valor.toString());
    } else {
      setCliente("");
      setProduto("");
      setValor("");
    }
  }, [orderToEdit]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (orderToEdit) {
      await api.put(`/orders/${orderToEdit.id}`, {
        id: orderToEdit.id,
        cliente,
        produto,
        valor: parseFloat(valor),
      });
      onEditComplete?.();
    } else {
      await api.post("/orders", {
        cliente,
        produto,
        valor: parseFloat(valor),
        status: OrderStatus.Pendente,
        dataCriacao: new Date().toISOString(),
      });
      onOrderCreated?.();
    }

    setCliente("");
    setProduto("");
    setValor("");
  }

  return (
    <form
      className="bg-white p-6 rounded-2xl shadow-lg mb-6 max-w-md mx-auto border border-gray-100"
      onSubmit={handleSubmit}
    >
      <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
        {orderToEdit ? "Editar Pedido" : "Novo Pedido"}
      </h2>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Nome do Cliente"
          value={cliente}
          onChange={(e) => setCliente(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
          required
        />
        <input
          type="text"
          placeholder="Produto"
          value={produto}
          onChange={(e) => setProduto(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
          required
        />
        <input
          type="number"
          placeholder="Valor (R$)"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full mt-6 bg-blue-500 text-white font-medium py-3 rounded-lg hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 transition cursor-pointer"
      >
        {orderToEdit ? "Salvar Alterações" : "Criar Pedido"}
      </button>
    </form>
  );
}
