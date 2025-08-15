import { useState } from "react";
import type { Order } from "../types/order";
import { OrderStatus } from "../types/order";
import { FaTrash, FaEdit, FaSync } from "react-icons/fa";

const OrderStatusMap: Record<OrderStatus, string> = {
  [OrderStatus.Pendente]: "Pendente",
  [OrderStatus.Processando]: "Processando",
  [OrderStatus.Finalizado]: "Finalizado",
};

export function OrderTable({
  orders,
  onSelect,
  onRefresh,
  onEditSelect,
  onDelete,
}: {
  orders: Order[];
  onSelect: (order: Order) => void;
  onRefresh: () => void;
  onEditSelect: (order: Order) => void;
  onDelete: (id: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<OrderStatus | "">("");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.cliente.toLowerCase().includes(search.toLowerCase()) ||
      order.produto.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "" ? true : order.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="mt-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-2">
        <div className="flex gap-2">
          <button
            onClick={onRefresh}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-full shadow-md hover:bg-blue-600 transition cursor-pointer"
          >
            <FaSync className="w-4 h-4" /> Atualizar
          </button>

          <select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(
                e.target.value === "" ? "" : Number(e.target.value) as OrderStatus
              )
            }
            className="border p-2 rounded-lg shadow-sm cursor-pointer"
          >
            <option value="">Todos os Status</option>
            <option value={OrderStatus.Pendente}>Pendente</option>
            <option value={OrderStatus.Processando}>Processando</option>
            <option value={OrderStatus.Finalizado}>Finalizado</option>
          </select>
        </div>

        <input
          type="text"
          placeholder="Pesquisar por cliente ou produto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded-lg shadow-sm w-full md:w-64"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <thead>
            <tr className="bg-gray-50 text-gray-700 uppercase text-sm tracking-wider">
              <th className="p-4 text-left">Cliente</th>
              <th className="p-4 text-left">Produto</th>
              <th className="p-4 text-left">Valor</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order, index) => (
                <tr
                  key={order.id}
                  className={`transition ${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-blue-50`}
                >
                  <td
                    className="p-4 cursor-pointer"
                    onClick={() => onSelect(order)}
                  >
                    {order.cliente}
                  </td>
                  <td className="p-4">{order.produto}</td>
                  <td className="p-4 font-medium text-gray-800">
                    R$ {order.valor.toFixed(2)}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium
                        ${order.status === OrderStatus.Pendente
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === OrderStatus.Processando
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                        }`}
                    >
                      {OrderStatusMap[order.status]}
                    </span>
                  </td>
                  <td className="p-4 flex gap-3">
                    <button
                      onClick={() => onEditSelect(order)}
                      className="text-blue-500 hover:text-blue-700 cursor-pointer"
                      title="Editar pedido"
                    >
                      <FaEdit />
                    </button>

                    <button
                      onClick={() => onDelete(order.id)}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                      title="Excluir pedido"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-500 italic">
                  Nenhum pedido encontrado
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
