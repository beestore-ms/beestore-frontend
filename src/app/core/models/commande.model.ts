/** Statuts possibles d'une commande (OrderStatus côté order-service). */
export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'REJECTED';

/** Miroir de l'entité Order exposée par order-service (GET /api/orders). */
export interface Order {
  id: number;
  productId: number;
  quantity: number;
  customerName: string;
  status: OrderStatus;
  createdAt: string;
  /** Raison du rejet renvoyée par product-service (null si la commande n'est pas rejetée). */
  rejectionReason: string | null;
}

/** Corps envoyé en POST /api/orders (CreateOrderRequest). */
export interface CreateOrderRequest {
  productId: number;
  quantity: number;
  customerName: string;
}
