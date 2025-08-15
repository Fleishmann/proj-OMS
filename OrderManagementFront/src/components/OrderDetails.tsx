import { OrderStatus } from "../types/order";

const OrderStatusMap: Record<OrderStatus, string> = {
  [OrderStatus.Pendente]: "Pendente",
  [OrderStatus.Processando]: "Processando",
  [OrderStatus.Finalizado]: "Finalizado",
};

export function OrderDetails({ order, onClose }: { order: any; onClose: () => void }) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md animate-fadeIn">
        <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
          Detalhes do Pedido
        </h2>

        <div className="space-y-2 text-gray-700">
          <p><strong>Cliente:</strong> {order.cliente}</p>
          <p><strong>Produto:</strong> {order.produto}</p>
          <p><strong>Valor:</strong> R$ {order.valor.toFixed(2)}</p>
          <p><strong>Status:</strong> {OrderStatusMap[order.status as OrderStatus]}</p>
          <p>
            <strong>Data:</strong>{" "}
            {new Date(order.dataCriacao).toLocaleString("pt-BR")}
          </p>
        </div>

        <div className="mt-6 text-center">
          <button
            className="bg-blue-500 text-white px-6 py-2 rounded-full shadow-md hover:bg-blue-600 transition"
            onClick={onClose}
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
