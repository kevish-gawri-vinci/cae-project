interface ReservationBatch {
  id: number;
  retrievalDate: string;
  totalPrice: number;
  status: 'created' | 'canceled' | 'retrieved' | 'abandoned';
  totalQuantity: number;
  firstName: string;
  lastName: string;
}

interface ProductReservation {
  quantity: number;
  productName: string;
  unitPrice: number;
  linePrice: number;
  unit: string;
}

interface ReservationContextType {
  getReservations: () => Promise<ReservationBatch[]>;
  getReservationInfo: (reservationId: number) => Promise<ProductReservation[]>;
  cancelReservation: (reservationId: number) => Promise<void>;
  retrieveReservation: (reservationId: number) => Promise<void>;
  abandonReservation: (reservationId: number) => Promise<void>;
}

export type { ReservationBatch, ProductReservation, ReservationContextType };
