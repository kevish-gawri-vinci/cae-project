interface ReservationBatch {
  id: number;
  retrievalDate: string;
  totalPrice: number;
  status: 'created' | 'canceled' | 'retrieved' | 'abandoned';
  totalQuantity: number;
  firstName: string;
  lastName: string;
  version?: number;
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
  cancelReservation: (
    reservationId: number,
  ) => Promise<void>;
  retrieveReservation: (
    reservationId: number,
    version: number | undefined,
  ) => Promise<void>;
  abandonReservation: (
    reservationId: number,
    version: number | undefined,
  ) => Promise<void>;
}

export type { ReservationBatch, ProductReservation, ReservationContextType };
