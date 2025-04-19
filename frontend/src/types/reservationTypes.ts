interface ReservationBatch {
  id: number;
  retrievalDate: string;
  totalPrice: number;
  status: 'created' | 'canceled' | 'retrieved' | 'paid';
  totalQuantity: number;
}

interface ProductReservation {
  quantity: number;
  productName: string;
  unitPrice: number;
  linePrice: number;
}

interface ReservationContextType {
  getReservations: () => Promise<ReservationBatch[]>;
  getReservationInfo: (reservationId: number) => Promise<ProductReservation[]>;
  cancelReservation: (reservationId: number) => Promise<void>;
}

export type { ReservationBatch, ProductReservation, ReservationContextType };
