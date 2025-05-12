import { createContext, ReactNode, useContext } from 'react';
import { removeStockService } from '../models/batchService';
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
  fetchAllTimeSalesForOneProduct,
  fetchYearSalesForOneProduct,
  postCreateSale,
  getAllProductTypesService,
  createProductTypeService,
  editProductTypeService,
} from '../models/batchService';

import {
  BatchProposal,
  BatchContextType,
  batchestatus,
  ProductSales,
  EditProductType,
  ProductType,
} from '../types/batchTypes';
import { SaleLine } from '../types/basketTypes';

const defaultBatchContext: BatchContextType = {
  createbatch: () => {},
  fetchProductsByName: () => Promise.resolve([]),
  getMybatches: async () => Promise.resolve([]),
  getAllImages: () => Promise.resolve([]),
  uploadNewImage: async () => Promise.resolve(),
  removeFromSale: async () => Promise.resolve(),
  updateImage: () => {},
  getAllbatches: async () => Promise.resolve([]),
  refuseOrAcceptBatch: async () => {},
  getProposedBatches: async () => Promise.resolve([]),
  getAcceptedBatches: async () => Promise.resolve([]),
  deliveredBatch: async () => {},
  getSales: async () => Promise.resolve(undefined),
  finalizeSale: async () => {},
  getAllProductType: async () => Promise.resolve([]),
  createProductType: async () => {},
  editProductType: async () => {},
};

const BatchContext = createContext<BatchContextType>(defaultBatchContext);

const BatchContextProvider = ({ children }: { children: ReactNode }) => {
  const { authenticatedUser } = useContext<UserContextType>(UserContext);

  const createbatch = async (data: BatchProposal) => {
    if (!authenticatedUser) {
      throw new Error('Utilisateur non authentifié');
    }
    if (authenticatedUser.role != 'producer') {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    }
    try {
      await createbatcheservice(data, authenticatedUser.token);
    } catch (error) {
      throw new Error('Erreur lors de la création du lot. Veuillez réessayer.');
    }
  };

  const fetchProductsByName = async (name: string) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    const products = await fetchProductsByNameService(
      name,
      authenticatedUser.token,
    );
    if (!products) {
      return;
    }
    return products;
  };

  const getMybatches = async (filtre: batchestatus) => {
    if (!authenticatedUser) {
      throw new Error('Utilisateur non authentifié');
    }
    if (authenticatedUser.role != 'producer') {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    }
    const batches = await getMybatchesService(authenticatedUser.token, filtre);
    if (!batches) {
      throw new Error('Erreur lors de la récupération des lots');
    }
    return batches;
  };

  const getAllImages = async (name: string) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (authenticatedUser.role != 'producer') {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    }
    const images = await getAllImagesService(name, authenticatedUser.token);
    if (!images) {
      throw new Error('Erreur lors de la récupération des images');
    }
    return images;
  };
  const uploadNewImage = async (name: number, file: File) => {
    if (!authenticatedUser) {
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
    }
    if (authenticatedUser.role != 'producer') {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    }
    try {
      await updateImageService(name, pictureUrl, authenticatedUser.token);
    } catch (error) {
      throw new Error(
        "Erreur lors de la mise à jour de l'image. Veuillez réessayer.",
      );
    }
  };

  const getAllbatches = async () => {
    const batches = await getAllbatchesService();
    if (!batches) {
      return [];
    }
    if (batches.length === 0) {
      return [];
    }
    return batches;
  };

  const refuseOrAcceptBatch = async (
    id: number,
    decision: 'refuse' | 'accept',
    version: number | undefined,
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
        version,
        raison || undefined,
      );
    } catch (error) {
      throw new Error(
        `Erreur lors de ${decision === 'accept' ? "l'acceptation" : 'du refus'} du lot.` +
          error,
      );
    }
  };

  const getProposedBatches = async () => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (authenticatedUser.role != 'manager') {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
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

  const deliveredBatch = async (id: number, version: number | undefined) => {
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
      await deliveredBatchesService(id, authenticatedUser.token, version);
    } catch (error) {
      throw new Error(
        'Erreur lors de enregistrement de la livraison du lot. Veuillez réessayer.',
      );
    }
  };

  const getSales = async (
    productId: number | undefined,
    year: number | undefined,
  ) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (
      authenticatedUser.role != 'manager' &&
      authenticatedUser.role != 'volunteer'
    ) {
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    }
    const token = authenticatedUser.token;
    let sales: ProductSales | undefined = undefined;
    if (productId) {
      if (year) {
        sales = await fetchYearSalesForOneProduct(token, productId, year);
      } else {
        sales = await fetchAllTimeSalesForOneProduct(token, productId);
      }
    }
    if (!sales) {
      throw new Error();
    }
    return sales;
  };

  const removeFromSale = async (
    batchId: number,
    quantity: number,
    version: number | undefined,
  ) => {
    if (!authenticatedUser) {
      throw new Error('Utilisateur non authentifié');
    }
    try {
      await removeStockService(
        batchId,
        quantity,
        authenticatedUser.token,
        version,
      );
    } catch (error) {
      throw new Error('Erreur lors du retrait de stock');
    }
  };

  const finalizeSale = async (saleLines: SaleLine[]) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    const token = authenticatedUser.token;
    try {
      await postCreateSale(token, saleLines);
    } catch (error) {
      throw new Error();
    }
  };

  const getAllProductType = async () => {
    let productTypes: ProductType[] = [];
    const response = await getAllProductTypesService();
    if (response) {
      productTypes = response.map((type: ProductType) => ({
        id: type.id,
        type: type.type,
      }));
    }
    return productTypes;
  };

  const createProductType = async (name: string) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (authenticatedUser.role != 'manager')
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    const token = authenticatedUser.token;
    try {
      await createProductTypeService(token, name);
    } catch (error) {
      throw new Error();
    }
  };

  const editProductType = async (data: EditProductType) => {
    if (!authenticatedUser) throw new Error('Utilisateur non authentifié');
    if (authenticatedUser.role != 'manager')
      throw new Error(
        "Vous n'avez pas les droits nécessaires pour effectuer cette action.",
      );
    const token = authenticatedUser.token;
    try {
      await editProductTypeService(token, data);
    } catch (error) {
      throw new Error();
    }
  };

  const myContext: BatchContextType = {
    removeFromSale,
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
    getSales,
    finalizeSale,
    getAllProductType,
    createProductType,
    editProductType,
  };

  return (
    <BatchContext.Provider value={myContext}>{children}</BatchContext.Provider>
  );
};

export { BatchContext, BatchContextProvider };
