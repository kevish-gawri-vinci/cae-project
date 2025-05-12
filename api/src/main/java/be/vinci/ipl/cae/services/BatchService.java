package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.exceptions.InvalidStatusException;
import be.vinci.ipl.cae.exceptions.ResourceNotFoundException;
import be.vinci.ipl.cae.exceptions.UnauthorizedActionException;
import be.vinci.ipl.cae.models.dtos.BatchDecisionDto;
import be.vinci.ipl.cae.models.dtos.BatchProposalDto;
import be.vinci.ipl.cae.models.dtos.BatchResponse;
import be.vinci.ipl.cae.models.dtos.InSaleBatchDto;
import be.vinci.ipl.cae.models.dtos.PhotoDto;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.BatchStatus;
import be.vinci.ipl.cae.models.entities.Manager;
import be.vinci.ipl.cae.models.entities.Photo;
import be.vinci.ipl.cae.models.entities.Producer;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.models.entities.ProductType;
import be.vinci.ipl.cae.models.entities.Unit;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.repositories.BatchRepository;
import be.vinci.ipl.cae.repositories.ManagerRepository;
import be.vinci.ipl.cae.repositories.PhotoRepository;
import be.vinci.ipl.cae.repositories.ProducerRepository;
import be.vinci.ipl.cae.repositories.ProductRepository;
import be.vinci.ipl.cae.repositories.ProductTypeRepository;
import be.vinci.ipl.cae.repositories.UnitRepository;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.OptimisticLockException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

/**
 * User service.
 */
@Service
public class BatchService {

  private final BatchRepository batchRepository;
  private final ProducerRepository producerRepository;
  private final ProductRepository productRepository;
  private final ProductTypeRepository productTypeRepository;
  private final UnitRepository unitRepository;
  private final PhotoRepository photoRepository;
  private final PhotoService photoService;
  private final ManagerRepository managerRepository;
  private final NotificationService notificationService;

  /**
   * Constructor of BatchService.
   *
   * @param batchRepository is the repository of Batch.
   */
  BatchService(
      BatchRepository batchRepository,
      ProducerRepository producerRepository,
      ProductRepository productRepository,
      ProductTypeRepository productTypeRepository,
      UnitRepository unitRepository,
      PhotoRepository photoRepository,
      PhotoService photoService,
      ManagerRepository managerRepository,
      NotificationService notificationService) {
    this.producerRepository = producerRepository;
    this.batchRepository = batchRepository;
    this.productRepository = productRepository;
    this.productTypeRepository = productTypeRepository;
    this.unitRepository = unitRepository;
    this.photoRepository = photoRepository;
    this.photoService = photoService;
    this.managerRepository = managerRepository;
    this.notificationService = notificationService;
  }

  /**
   * Service method to get past batches of the producer.
   *
   * @param userProducer the user making the request
   * @return ArrayList of batches.
   */
  public List<BatchResponse> getPastBatches(User userProducer) {
    Producer producer = searchProducer(userProducer);
    BatchStatus status = getStatus("sold_out");
    Iterable<Batch> result = batchRepository.findByProducerAndStatus(producer, status);
    return formatBatchResponse(result);
  }

  /**
   * Service method to get every batches made by the producer.
   *
   * @param userProducer the producer making the request.
   * @return a list of the batches
   */
  public List<BatchResponse> getAllBatches(User userProducer) {
    Producer producer = searchProducer(userProducer);

    Iterable<Batch> result = batchRepository.findByProducer(producer);
    return formatBatchResponse(result);
  }

  private List<BatchResponse> formatBatchResponse(Iterable<Batch> result) {
    List<BatchResponse> responses = new ArrayList<>();
    result.forEach(batch -> {
      BatchResponse res = new BatchResponse();
      res.setId(batch.getId());
      res.setUnitPrice(batch.getUnitPrice());
      res.setSoldQuantity(batch.getSoldQuantity());
      res.setStock(batch.getAvailableQuantity());
      res.setReservedQuantity(batch.getReservedQuantity());
      res.setStatus(batch.getStatus().getStatus());
      PhotoDto photo = new PhotoDto();
      photo.setUrl(batch.getPhoto().getUrl());
      res.setPhoto(photo);
      ProductDto product = new ProductDto();
      product.setName(batch.getProduct().getName());
      product.setDescription(batch.getProduct().getDescription());
      product.setUnit(batch.getProduct().getUnit().getUnit());
      product.setType(batch.getProduct().getType().getType());
      res.setProduct(product);
      res.setAvailabilityDate(batch.getAvailabilityDate());
      responses.add(res);
    });
    return responses;
  }

  /**
   * Service method to get active reservations of the producer.
   *
   * @param userProducer the producer.
   * @return ArrayList of batches.
   */
  public List<BatchResponse> getActiveBatches(User userProducer) {
    Producer producer = searchProducer(userProducer);
    BatchStatus status = getStatus("available");
    Iterable<Batch> result = batchRepository.findByProducerAndStatus(producer, status);
    return formatBatchResponse(result);
  }

  /**
   * Service method to add the batch proposal.
   *
   * @param details details of the batch.
   */
  //REFACTORED
  @Transactional
  public void addBatch(BatchProposalDto details, User userProducer, MultipartFile image) {
    Product product = searchOrCreateProduct(
        details.getProduct().getName(),
        details.getProduct().getType(),
        details.getProduct().getUnit(),
        details.getProduct().getDescription()
    );
    Producer producer = searchProducer(userProducer);
    Photo photo;
    BatchStatus status = getStatus("proposed");
    if (image == null) { //ADD WITH EXISTING ONE
      String url = details.getPhotoUrl();
      photo = photoRepository.findByProductAndUrl(product, url)
        .orElseGet(() -> createNewPhoto(url, product));
    } else { // ADD NEW ONE
      String imageUrl = photoService.uploadImageToBlob(image);
      photo = createPhoto(imageUrl, product);
    }
    createBatch(
        product,
        producer,
        photo,
        status,
        details.getUnitPrice(),
        details.getAvailabilityDate(),
        details.getQuantity()
    );
  }

  /**
   * Gets the status object specified in the parameters.
   *
   * @param status string of the status
   * @return BatchStatus object
   */
  public BatchStatus getStatus(String status) {
    BatchStatus batchStatus = new BatchStatus();
    batchStatus.setStatus(status);
    return batchStatus;
  }

  private Product searchOrCreateProduct(
      String productName,
      String productType,
      String productUnit,
      String description
  ) {
    return productRepository.findByNameIgnoreCase(productName)
        .orElseGet(() -> {
          Product productToBeAdded = new Product();
          ProductType type = productTypeRepository.findByType(productType);
          Unit unit = unitRepository.findByUnit(productUnit);
          productToBeAdded.setName(productName);
          productToBeAdded.setDescription(description);
          productToBeAdded.setType(type);
          productToBeAdded.setUnit(unit);
          productRepository.save(productToBeAdded);
          return productToBeAdded;
        });
  }

  private Photo createPhoto(String imageUrl, Product product) {
    Photo photo = new Photo();
    photo.setUrl(imageUrl);
    photo.setProduct(product);
    return photoRepository.save(photo);
  }

  private Producer searchProducer(User user) {
    return producerRepository.getProducerById(user.getId())
        .orElseThrow(() -> new UnauthorizedActionException());
  }

  private void createBatch(
      Product product,
      Producer producer,
      Photo photo,
      BatchStatus batchStatus,
      double unitPrice,
      String availabilityDate,
      int availableQuantity
  ) {
    Batch proposedBatch = new Batch();
    proposedBatch.setAvailabilityDate(LocalDate.parse(availabilityDate));
    proposedBatch.setAvailableQuantity(availableQuantity);
    proposedBatch.setReservedQuantity(0);
    proposedBatch.setSoldQuantity(0);
    proposedBatch.setUnitPrice(unitPrice);
    proposedBatch.setStatus(batchStatus);
    proposedBatch.setProducer(producer);
    proposedBatch.setProduct(product);
    proposedBatch.setPhoto(photo);
    batchRepository.save(proposedBatch);
  }

  /**
   * Gets all batches that are available.
   *
   * @return a list of batches that are currently in sale
   */
  public List<InSaleBatchDto> getInSaleBatches() {
    return getBatchesByStatus("available", true);
  }

  private List<InSaleBatchDto> getBatchesByStatus(String statusName, boolean hasVersion) {
    BatchStatus status = getStatus(statusName);
    Iterable<Batch> batches = batchRepository.findByStatus(status);
    List<InSaleBatchDto> list = new ArrayList<>();
    batches.forEach(batch -> {
      list.add(buildInSaleBatch(batch, hasVersion));
    });
    return list;
  }

  /**
   * build a InSaleBatchDto of batch.
   *
   * @param batch of inSaleBatchDto
   * @return InSaleBatchDto
   */
  public InSaleBatchDto buildInSaleBatch(Batch batch, boolean hasVersion) {
    InSaleBatchDto inSaleBatch = new InSaleBatchDto();
    inSaleBatch.setName(batch.getProduct().getName());
    inSaleBatch.setDescription(batch.getProduct().getDescription());
    inSaleBatch.setPhotoUrl(batch.getPhoto().getUrl());
    inSaleBatch.setAvailableQuantity(batch.getAvailableQuantity());
    inSaleBatch.setUnitPrice(batch.getUnitPrice());
    inSaleBatch.setUnit(batch.getProduct().getUnit().getUnit());
    inSaleBatch.setId(batch.getId());
    inSaleBatch.setType(batch.getProduct().getType().getType());
    if (hasVersion) {
      inSaleBatch.setVersion(batch.getVersion());
    }
    return inSaleBatch;
  }

  private boolean checkIfBatchIsProposed(Batch batch) {
    return "proposed".equals(batch.getStatus().getStatus());
  }

  private boolean checkIfBatchIsAccepted(Batch batch) {
    return "accepted".equals(batch.getStatus().getStatus());
  }

  private void updateBatchStatus(Batch batch, Long userId, String newStatus, String reason) {
    if (!checkIfBatchIsProposed(batch)) {
      throw new InvalidStatusException();
    }
    BatchStatus status = getStatus(newStatus);
    Manager manager = managerRepository.findManagerById(userId);
    batch.setStatus(status);
    batch.setApprovedBy(manager);
    String body = "votre batch a ete accepte avec sucess";
    if ("refused".equals(newStatus) && reason != null) {
      notificationService.createNotification(batch, reason, "Batch refusé");
    } else {
      notificationService.createNotification(batch, body, "Batch accepted");
    }

    batchRepository.save(batch);
  }

  /**
   * accept a proposed batch.
   * check if batch with the same id exist.
   * check if batch status is proposed.
   *
   * @param id id of the batch
   * @param requesterId if of the manager
   */
  @Transactional
  public void acceptBatch(Long id, Long requesterId, BatchDecisionDto requestDto) {
    Batch batch = batchRepository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException());
    if (!requestDto.getVersion().equals(batch.getVersion())) {
      throw new OptimisticLockException("Conflit de version, veuillez raffraîchir la page");
    }
    // Check of versions
    updateBatchStatus(batch, requesterId, "accepted", null);
  }

  /**
   * refuse a proposed batch and save a notification with the reason.
   * check if batch with the same id exist.
   * check if batch status is proposed.
   *
   * @param id id of the batch
   * @param requesterId if of the manager
   */
  @Transactional
  public void refuseBatch(Long id, Long requesterId, BatchDecisionDto requestDto) {
    Batch batch = batchRepository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException());
    if (!requestDto.getVersion().equals(batch.getVersion())) {
      throw new OptimisticLockException("Conflit de version, veuillez raffraîchir la page");
    }
    updateBatchStatus(batch, requesterId, "refused", requestDto.getReason());
  }

  /**
   * Gets all batches that are proposed.
   *
   * @return a list of batches that are currently proposed
   */
  public List<InSaleBatchDto> getProposedBatchesManager() {
    return getBatchesByStatus("proposed", true);
  }


  /**
   * Gets all batches that are accepted.
   *
   * @return a list of batches that are currently accepted
   */
  public List<InSaleBatchDto> getAcceptedBatchesManager() {
    return getBatchesByStatus("accepted", true);
  }

  /**
   * Checks if the batch is in sale.
   *
   * @param batch batch to be checked
   * @return true if in sale false otherwise
   */
  public boolean checkIfBatchInSale(Batch batch) {
    // reservationRepository.delete(reservation);
    return "available".equals(batch.getStatus().getStatus());
  }

  /**
   * Checks and updates the batch status to sold_out if no available quantity.
   *
   * @param batch batch to be checked and updated
   * @return the updated batch
   */
  public Batch checkAvailableQuantity(Batch batch) {
    if (batch.getAvailableQuantity() == 0) {
      BatchStatus newStatus = getStatus("sold_out");
      batch.setStatus(newStatus);
    }
    return batch;
  }

  /**
   * service methode to change the batch status to available.
   * check if batch with the same id exist.
   * check if batch status id accepted.
   *
   * @param id if oh the batch
   * @param version versionof the received batch
   */
  @Transactional
  public void deliveredBatch(Long id, Long version) {
    Batch batch = batchRepository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException());

    if (!batch.getVersion().equals(version)) {
      throw new OptimisticLockException("Conflit de version détecté, veuillez raffraichir la page ");
    }

    if (!checkIfBatchIsAccepted(batch)) {
      throw new InvalidStatusException();
    }
    batch.setStatus(getStatus("available"));
    batch.setDeliveryDate(LocalDate.now());
    batchRepository.save(batch);
  }

  /**
   * Service method to update the photo of a batch with an existing photo.
   * It will check if user is the owner of the batch or not.
   *
   * @param newUrl url of the new photo.
   * @param requester producer making the request.
   */
  @Transactional
  public void updatePhotoWithExistingOne(Long batchId, String newUrl, User requester) {
    Batch batch = getBatchByIdIfExists(batchId);
    checkIfProducerIsOwner(batch, requester);
    checkIfIsValidBatchStatus(batch);
    Product product = batch.getProduct();
    // Check if this photo already exists with this product
    Photo photo = photoRepository.findByProductAndUrl(product, newUrl)
        .orElseGet(() -> createNewPhoto(newUrl, product));
    batch.setPhoto(photo);
    batchRepository.save(batch);
  }

  /**
   * Service method to update the photo of a batch with a new photo to be uploaded.
   * It will check if user is the owner of the batch or not and has valid status.
   *
   * @param imageFile file of the new picture.
   * @param requester producer making the request.
   */
  @Transactional
  public void updatePhotoWithNewOne(Long batchId, MultipartFile imageFile, User requester) {
    Batch batch = getBatchByIdIfExists(batchId);
    checkIfProducerIsOwner(batch, requester);
    checkIfIsValidBatchStatus(batch);
    String newUrl = photoService.uploadImageToBlob(imageFile);
    Product product = batch.getProduct();
    Photo photo = createNewPhoto(newUrl, product);
    batch.setPhoto(photo);
    batchRepository.save(batch);
  }

  private Photo createNewPhoto(String photoUrl, Product product) {
    Photo photo = new Photo();
    photo.setUrl(photoUrl);
    photo.setProduct(product);
    return photoRepository.save(photo);
  }

  private void checkIfProducerIsOwner(Batch batch, User producer) {
    if (!batch.getProducer().getId().equals(producer.getId())) {
      throw new UnauthorizedActionException();
    }
  }

  private void checkIfIsValidBatchStatus(Batch batch) {
    String status = batch.getStatus().getStatus();
    if ("refused".equals(status) || "sold_out".equals(status)) {
      throw new InvalidStatusException();
    }
  }

  private Batch getBatchByIdIfExists(Long batchId) {
    return batchRepository.findById(batchId)
        .orElseThrow(() -> new ResourceNotFoundException());
  }

  /**
   * Removes stock from a batch if the user has the proper role.
   *
   * <p>This operation fails if the quantity is invalid or the batch is not found.
   *
   * @param batchId the ID of the batch
   * @param quantity the quantity to remove
   */
  public void removeFromStock(Long batchId, int quantity) {
    Batch batch = batchRepository.findWithLock(batchId)
        .orElseThrow(() -> new ResourceNotFoundException());

    if (quantity > batch.getAvailableQuantity()) {
      throw new InvalidStatusException("Quantité invalide");
    }
    int quantiteRestante  = batch.getAvailableQuantity() - quantity;

    if (quantiteRestante  <= 0) {
      batch.setStatus(getStatus("sold_out"));
    }

    batch.setAvailableQuantity(quantiteRestante);
    batchRepository.save(batch);
  }
}
