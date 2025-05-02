import { createContext, ReactNode, useContext } from 'react';

import { UserContext } from './UserContext';
import { UserContextType } from '../types/types';
import {
  createbatcheservice,
  fetchProductsByNameService,
  getMybatchesService,
  getAllImagesService,
  uploadNewImageService,
  updateImageService,
  getAllbatchesService,
  refuseOrAcceptBatchService,
  getProposedBatchesService,
  getAcceptedBatchesService,
  deliveredBatchesService,
} from '../models/batchService';

import {
  BatchProposal,
  BatchContextType,
  batchestatus,
} from '../types/batchTypes';

const defaultBatchContext: BatchContextType = {
  createbatch: () => {},
  fetchProductsByName: () => Promise.resolve([]),
  getMybatches: async () => Promise.resolve([]),
  getAllImages: () => Promise.resolve([]),
  uploadNewImage: async () => Promise.resolve(),
  updateImage: () => {},
  getAllbatches: async () => Promise.resolve([]),
  refuseOrAcceptBatch: async () => {},
  getProposedBatches: async () => Promise.resolve([]),
  getAcceptedBatches: async () => Promise.resolve([]),
  deliveredBatch: async () => {},
};

const BatchContext = createContext<BatchContextType>(defaultBatchContext);

const BatchContextProvider = ({ children }: { children: ReactNode }) => {
  const { authenticatedUser } = useContext<UserContextType>(UserContext);

  const createbatch = async (data: BatchProposal) => {
    if (!authenticatedUser) {
      console.error('Utilisateur non authentifié');
      throw new Error('Utilisateur non authentifié');
    }
    if (authenticatedUser.role != 'producer') {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    }
    try {
      await createbatcheservice(data, authenticatedUser.token);
      // alert('Lot créé avec succès !'); // in success message context
    } catch (error) {
      throw new Error('Erreur lors de la création du lot. Veuillez réessayer.');
    }
  };

  const fetchProductsByName = async (name: string) => {
    if (!authenticatedUser) {
      console.error('Utilisateur non authentifié');
      return;
    }
    const products = await fetchProductsByNameService(
      name,
      authenticatedUser.token,
    );
    if (!products) {
      console.error('Erreur lors de la récupération des produits');
      return;
    }
    return products;
  };

  const getMybatches = async (filtre: batchestatus) => {
    if (!authenticatedUser) {
      throw new Error('Utilisateur non authentifié');
      return [];
    }
    if (authenticatedUser.role != 'producer') {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
      return [];
    }
    const batches = await getMybatchesService(authenticatedUser.token, filtre);
    if (!batches) {
      throw new Error('Erreur lors de la récupération des lots');
      return [];
    }
    if (batches.length === 0) {
      throw new Error("Vous n'avez aucun lot");
      return [];
    }
    return batches;
  };

  const getAllImages = async (name: string) => {
    if (!authenticatedUser) {
      console.error('Utilisateur non authentifié');
      return;
    }
    if (authenticatedUser.role != 'producer') {
      console.error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
      return;
    }
    const images = await getAllImagesService(name, authenticatedUser.token);
    if (!images) {
      console.error('Erreur lors de la récupération des images');
      return;
    }
    return images;
  };
  const uploadNewImage = async (name: number, file: File) => {
    if (!authenticatedUser) {
      console.error('Utilisateur non authentifié');
      throw new Error('Utilisateur non authentifié');
    }
    if (authenticatedUser.role != 'producer') {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    }
    try {
      await uploadNewImageService(name, file, authenticatedUser.token);
    } catch (error) {
      throw new Error(
        "Erreur lors du téléchargement de l'image. Veuillez réessayer.",
      );
    }
  };

  const updateImage = async (name: number, pictureUrl: string) => {
    if (!authenticatedUser) {
      throw new Error('Utilisateur non authentifié');
      return;
    }
    if (authenticatedUser.role != 'producer') {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
      return;
    }
    try {
      await updateImageService(name, pictureUrl, authenticatedUser.token);
      alert('Image mise à jour avec succès !');
    } catch (error) {
      throw new Error(
        "Erreur lors de la mise à jour de l'image. Veuillez réessayer.",
      );
    }
  };

  const getAllbatches = async () => {
    const batches = await getAllbatchesService();
    if (!batches) {
      console.error('Erreur lors de la récupération des lots');
      return [];
    }
    if (batches.length === 0) {
      console.log('Aucun lot trouvé');
      return [];
    }
    return batches;
  };

  const refuseOrAcceptBatch = async (
    id: number,
    decision: 'refuse' | 'accept',
    raison?: string,
  ) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (authenticatedUser.role != 'manager')
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    if ((decision === 'refuse' && !raison) || raison?.trim() === '')
      throw new Error('Veuillez fournir une raison pour le refus du lot.');
    try {
      await refuseOrAcceptBatchService(
        id,
        authenticatedUser.token,
        decision,
        raison || undefined,
      );
      alert(
        `Lot ${decision === 'accept' ? 'accepté' : 'refusé'} avec succès !`,
      );
    } catch (error) {
      throw new Error(
        `Erreur lors de ${decision === 'accept' ? "l'acceptation" : 'du refus'} du lot.` +
          error,
      );
    }
  };

  const getProposedBatches = async () => {
    if (!authenticatedUser) {
      console.error('Utilisateur non authentifié');
      return [];
    }
    if (authenticatedUser.role != 'manager') {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
      return [];
    }
    const batches = await getProposedBatchesService(authenticatedUser.token);
    return batches;
  };

  const getAcceptedBatches = async () => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (
      authenticatedUser.role != 'manager' &&
      authenticatedUser.role != 'volunteer'
    ) {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    }
    try {
      const batches = await getAcceptedBatchesService(authenticatedUser.token);
      return batches;
    } catch (error) {
      throw new Error('Erreur lors de la récupération des lots acceptés.');
    }
  };

  const deliveredBatch = async (id: number) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (
      authenticatedUser.role != 'manager' &&
      authenticatedUser.role != 'volunteer'
    ) {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    }
    try {
      await deliveredBatchesService(id, authenticatedUser.token);
      alert('Lot livré avec succès !');
    } catch (error) {
      throw new Error(
        'Erreur lors de enregistrement de la livraison du lot. Veuillez réessayer.',
      );
    }
  };

  const myContext: BatchContextType = {
    createbatch,
    fetchProductsByName,
    getMybatches,
    getAllImages,
    uploadNewImage,
    updateImage,
    getAllbatches,
    getProposedBatches,
    refuseOrAcceptBatch,
    getAcceptedBatches,
    deliveredBatch,
  };

  return (
    <BatchContext.Provider value={myContext}>{children}</BatchContext.Provider>
  );
};

export { BatchContext, BatchContextProvider };
