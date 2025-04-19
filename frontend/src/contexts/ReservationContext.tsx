import React, { createContext, ReactNode, useContext } from 'react';

import { ReservationContextType } from '../types/reservationTypes';

import { UserContext } from './UserContext';
import { UserContextType } from '../types/types';

import {
  cancelReservationService,
  getReservationInfoService,
  getReservationsService,
} from '../models/reservationService';

const defaultReservationContext: ReservationContextType = {
  getReservations: async () => [],
  getReservationInfo: async () => [],
  cancelReservation: async () => {},
};

const ReservationContext = createContext<ReservationContextType>(
  defaultReservationContext,
);

const ReservationContextProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { authenticatedUser } = useContext<UserContextType>(UserContext);
  console.log('ReservationProvider - authenticatedUser:', authenticatedUser);

  const getReservations = async () => {
    console.log('context appeller');

    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    try {
      const reservations = await getReservationsService(
        authenticatedUser.token,
      );
      return reservations;
    } catch (error) {
      throw new Error('Erreur lors de la récupération des réservations');
    }
  };

  const getReservationInfo = async (reservationId: number) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    try {
      const reservationInfo = await getReservationInfoService(
        authenticatedUser.token,
        reservationId,
      );
      return reservationInfo;
    } catch (error) {
      throw new Error(
        'Erreur lors de la récupération des informations de réservation',
      );
    }
  };

  const cancelReservation = async (reservationId: number) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    try {
      await cancelReservationService(authenticatedUser.token, reservationId);
    } catch (error) {
      throw new Error("Erreur lors de l'annulation de la réservation");
    }
  };

  return (
    <ReservationContext.Provider
      value={{ getReservations, getReservationInfo, cancelReservation }}
    >
      {children}
    </ReservationContext.Provider>
  );
};
export { ReservationContext, ReservationContextProvider };
