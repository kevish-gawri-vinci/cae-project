import { UserContext } from '../UserContext';
import { UserContextType} from '../../types/types';
import {
  ReservationBatch,
  ProductReservation,
  ReservationContextType,
} from '../../types/reservationTypes';
import { beforeEach, describe, expect, Mock, test, vi } from 'vitest';
import { useContext, useState } from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

import {
  getReservationsService,
  getReservationInfoService,
  cancelReservationService,
} from '../../models/reservationService';
import {
  ReservationContext,
  ReservationContextProvider,
} from '../ReservationContext';

vi.mock('../../models/reservationService', () => ({
  getReservationsService: vi.fn(),
  getReservationInfoService: vi.fn(),
  cancelReservationService: vi.fn(),
}));

const sampleReservationBatch: ReservationBatch = {
  id: 1,
  retrievalDate: '2025-05-01',
  totalPrice: 100,
  status: 'created',
  totalQuantity: 10,
};

const sampleProductReservation: ProductReservation = {
  quantity: 2,
  productName: 'Test Product',
  unitPrice: 50,
  linePrice: 100,
  unit: 'kg'
};

const sampleUserContext: UserContextType = {
  authenticatedUser: {
    token: 'fake-token',
    role: 'customer',
    firstName: 'Test',
  },
  registerUser: vi.fn(),
  loginUser: vi.fn(),
  clearUser: vi.fn(),
  changePassword: vi.fn(),
  getProfile: vi.fn(),
  registerNewManager: vi.fn(),
  registerNewProducer: vi.fn(),
  isReady: true,
};

const TestComponent = () => {
  const { getReservations, getReservationInfo, cancelReservation } =
    useContext<ReservationContextType>(ReservationContext);
  const [reservations, setReservations] = useState<ReservationBatch[]>([]);
  const [reservationInfo, setReservationInfo] = useState<ProductReservation[]>(
    [],
  );
  const [error, setError] = useState<string | null>(null);

  const handleGetReservations = async () => {
    try {
      const data = await getReservations();
      setReservations(data);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Erreur inconnue');
      }
    }
  };

  const handleGetReservationInfo = async (reservationId: number) => {
    try {
      const data = await await getReservationInfo(reservationId);
      setReservationInfo(data);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Erreur inconnue');
      }
    }
  };

  const handleCancelReservation = async (reservationId: number) => {
    try {
      await cancelReservation(reservationId);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Erreur inconnue');
      }
    }
  };

  return (
    <div>
      <button onClick={handleGetReservations}>Get Reservations</button>
      <button
        onClick={() => handleGetReservationInfo(sampleReservationBatch.id)}
      >
        Get Reservation Info
      </button>
      <button
        onClick={() => handleCancelReservation(sampleReservationBatch.id)}
      >
        Cancel Reservation
      </button>

      <div data-testid="reservation">
        {reservations.length > 0 ? (
          <ul>
            {reservations.map((reservation) => (
              <li key={reservation.id}>
                ID: {reservation.id} - Status: {reservation.status}
              </li>
            ))}
          </ul>
        ) : (
          <p>Aucune réservation</p>
        )}
      </div>
      <div data-testid="reservation-info">
        {reservationInfo.length > 0 ? (
          <ul>
            {reservationInfo.map((info, index) => (
              <li key={index}>Produit: {info.productName}</li>
            ))}
          </ul>
        ) : (
          <p>Aucune information de réservation</p>
        )}
      </div>
      <div data-testid="error-message">{error && <p>{error}</p>}</div>
    </div>
  );
};

describe('getReservation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('should fetch reservations', async () => {
    const mockReservations: ReservationBatch[] = [sampleReservationBatch];
    (getReservationsService as Mock).mockResolvedValue(mockReservations);

    render(
      <UserContext.Provider value={sampleUserContext}>
        <ReservationContextProvider>
          <TestComponent />
        </ReservationContextProvider>
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Get Reservations'));

    await waitFor(() => {
      expect(getReservationsService).toHaveBeenCalledWith('fake-token');
      expect(screen.getByText('ID: 1 - Status: created'));
    });
  });

  test('should return error if user is not authenticated', async () => {
    const mockReservations: ReservationBatch[] = [sampleReservationBatch];
    (getReservationsService as Mock).mockResolvedValue(mockReservations);

    render(
      <UserContext.Provider
        value={{ ...sampleUserContext, authenticatedUser: undefined }}
      >
        <ReservationContextProvider>
          <TestComponent />
        </ReservationContextProvider>
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Get Reservations'));

    await waitFor(() => {
      expect(getReservationsService).not.toHaveBeenCalled();
      expect(screen.getByText('Utilisateur non authentifié'));
    });
  });

  test('should handle error when fetching reservations', async () => {
    (getReservationsService as Mock).mockRejectedValue(new Error('Error'));

    render(
      <UserContext.Provider value={sampleUserContext}>
        <ReservationContextProvider>
          <TestComponent />
        </ReservationContextProvider>
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Get Reservations'));

    await waitFor(() => {
      expect(getReservationsService).toHaveBeenCalledWith('fake-token');
      expect(screen.getByText('Erreur lors de la récupération des réservations'));
    });
  });
});

describe('getReservationInfo', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('should fetch reservation info', async () => {
    const mockReservationInfo: ProductReservation[] = [
      sampleProductReservation,
    ];
    (getReservationInfoService as Mock).mockResolvedValue(mockReservationInfo);

    render(
      <UserContext.Provider value={sampleUserContext}>
        <ReservationContextProvider>
          <TestComponent />
        </ReservationContextProvider>
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Get Reservation Info'));

    await waitFor(() => {
      expect(getReservationInfoService).toHaveBeenCalledWith(
        'fake-token',
        sampleReservationBatch.id,
      );
    });
  });

  test('should return error if user is not authenticated', async () => {
    const mockReservationInfo: ProductReservation[] = [
      sampleProductReservation,
    ];
    (getReservationInfoService as Mock).mockResolvedValue(mockReservationInfo);

    render(
      <UserContext.Provider
        value={{ ...sampleUserContext, authenticatedUser: undefined }}
      >
        <ReservationContextProvider>
          <TestComponent />
        </ReservationContextProvider>
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Get Reservation Info'));

    await waitFor(() => {
      expect(getReservationInfoService).not.toHaveBeenCalled();
      expect(screen.getByText('Utilisateur non authentifié'));
    });
  });

  test('should handle error when fetching reservation info', async () => {
    (getReservationInfoService as Mock).mockRejectedValue(new Error('Error'));

    render(
      <UserContext.Provider value={sampleUserContext}>
        <ReservationContextProvider>
          <TestComponent />
        </ReservationContextProvider>
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Get Reservation Info'));

    await waitFor(() => {
      expect(getReservationInfoService).toHaveBeenCalledWith(
        'fake-token',
        sampleReservationBatch.id,
      );
      expect(
        screen.getByText(
          'Erreur lors de la récupération des informations de réservation'
        ),
      );
    });
  });
});

describe('cancelReservation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('should cancel reservation', async () => {
    (cancelReservationService as Mock).mockResolvedValue(undefined);

    render(
      <UserContext.Provider value={sampleUserContext}>
        <ReservationContextProvider>
          <TestComponent />
        </ReservationContextProvider>
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Cancel Reservation'));

    await waitFor(() => {
      expect(cancelReservationService).toHaveBeenCalledWith(
        'fake-token',
        sampleReservationBatch.id,
      );
    });
  });

  test('should return error if user is not authenticated', async () => {
    (cancelReservationService as Mock).mockResolvedValue(undefined);

    render(
      <UserContext.Provider
        value={{ ...sampleUserContext, authenticatedUser: undefined }}
      >
        <ReservationContextProvider>
          <TestComponent />
        </ReservationContextProvider>
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Cancel Reservation'));

    await waitFor(() => {
      expect(cancelReservationService).not.toHaveBeenCalled();
      expect(screen.getByText('Utilisateur non authentifié'));
    });
  });

  test('should handle error when canceling reservation', async () => {
    (cancelReservationService as Mock).mockRejectedValue(new Error('Error'));

    render(
      <UserContext.Provider value={sampleUserContext}>
        <ReservationContextProvider>
          <TestComponent />
        </ReservationContextProvider>
      </UserContext.Provider>,
    );

    fireEvent.click(screen.getByText('Cancel Reservation'));

    await waitFor(() => {
      expect(cancelReservationService).toHaveBeenCalledWith(
        'fake-token',
        sampleReservationBatch.id,
      );
      expect(screen.getByText("Erreur lors de l'annulation de la réservation"));
    });
  });
});
