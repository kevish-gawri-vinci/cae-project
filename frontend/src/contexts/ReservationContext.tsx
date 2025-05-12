import React, { createContext, ReactNode, useContext } from 'react';

import { ReservationContextType } from '../types/reservationTypes';

import { UserContext } from './UserContext';
import { UserContextType } from '../types/types';

import {
  cancelReservationService,
  getReservationInfoService,
  getReservationsService,
  retrieveReservationService,
  abandonReservationService,
} from '../models/reservationService';

const defaultReservationContext: ReservationContextType = {
  getReservations: async () => [],
  getReservationInfo: async () => [],
  cancelReservation: async () => {},
  retrieveReservation: async () => {},
  abandonReservation: async () => {},
};

const ReservationContext = createContext<ReservationContextType>(
  defaultReservationContext,
);

const ReservationContextProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { authenticatedUser } = useContext<UserContextType>(UserContext);

  const getReservations = async () => {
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

  const retrieveReservation = async (
    reservationId: number,
    version: number | undefined,
  ) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (
      authenticatedUser.role !== 'manager' &&
      authenticatedUser.role !== 'volunteer'
    ) {
      throw new Error('utilisateur non autorisé à effectuer cette action');
    }
    try {
      await retrieveReservationService(
        authenticatedUser.token,
        reservationId,
        version,
      );
    } catch (error) {
      throw new Error('Erreur lors de la récupération de la réservation');
    }
  };

  const abandonReservation = async (
    reservationId: number,
    version: number | undefined,
  ) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (
      authenticatedUser.role !== 'manager' &&
      authenticatedUser.role !== 'volunteer'
    ) {
      throw new Error('utilisateur non autorisé à effectuer cette action');
    }
    try {
      await abandonReservationService(
        authenticatedUser.token,
        reservationId,
        version,
      );
    } catch (error) {
      throw new Error("Erreur lors de l'abandon de la réservation");
    }
  };

  return (
    <ReservationContext.Provider
      value={{
        getReservations,
        getReservationInfo,
        cancelReservation,
        retrieveReservation,
        abandonReservation,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
};
export { ReservationContext, ReservationContextProvider };
