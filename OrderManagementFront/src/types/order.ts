export const OrderStatus = {
  Pendente: 0,
  Processando: 1,
  Finalizado: 2,
} as const;

export type OrderStatus = typeof OrderStatus[keyof typeof OrderStatus];

export interface Order {
  id: string;
  cliente: string;
  produto: string;
  valor: number;
  status: OrderStatus;
}
