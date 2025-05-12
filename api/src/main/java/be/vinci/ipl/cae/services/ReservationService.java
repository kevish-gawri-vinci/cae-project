package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.exceptions.ConflictingStateException;
import be.vinci.ipl.cae.exceptions.InvalidStatusException;
import be.vinci.ipl.cae.exceptions.ResourceNotFoundException;
import be.vinci.ipl.cae.exceptions.UnauthorizedActionException;
import be.vinci.ipl.cae.models.dtos.OneReservationDto;
import be.vinci.ipl.cae.models.dtos.ProductInReservationDto;
import be.vinci.ipl.cae.models.dtos.ReservationDetails;
import be.vinci.ipl.cae.models.dtos.ReservationProductLine;
import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.ProductReservation;
import be.vinci.ipl.cae.models.entities.ProductReservationId;
import be.vinci.ipl.cae.models.entities.Reservation;
import be.vinci.ipl.cae.models.entities.ReservationStatus;
import be.vinci.ipl.cae.models.entities.Sale;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.repositories.BatchRepository;
import be.vinci.ipl.cae.repositories.ProductReservationRepository;
import be.vinci.ipl.cae.repositories.ReservationRepository;
import jakarta.persistence.OptimisticLockException;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Reservation service.
 */
@Service
public class ReservationService {
  private final ReservationRepository reservationRepository;
  private final ProductReservationRepository productReservationRepository;
  private final BatchRepository batchRepository;
  private final BatchService batchService;
  private final SaleService saleService;

  /**
   * Constructor of the service.
   *
   * @param reservationRepository        is the injected repository.
   * @param productReservationRepository is the injected repository.
   * @param batchRepository              is the injected repository.
   */
  public ReservationService(ReservationRepository reservationRepository,
                            ProductReservationRepository productReservationRepository,
                            BatchRepository batchRepository, BatchService batchService,
                            SaleService saleService) {
    this.reservationRepository = reservationRepository;
    this.productReservationRepository = productReservationRepository;
    this.batchRepository = batchRepository;
    this.batchService = batchService;
    this.saleService = saleService;
  }

  /**
   * Finalize a reservation.
   *
   * @param details    details of the reservation.
   * @param customer is the user making the reservation.
   */
  @Transactional(timeout = 10)
  public void finalizeReservation(ReservationDetails details, User customer) {
    Reservation reservation = createReservation(customer, details.getRetrievalDate());
    double totalPrice = 0;
    // Total price calculation
    List<ReservationProductLine> products = details.getProducts();
    for (ReservationProductLine product : products) {
      Batch batch = getBatchById(product.getId());
      // Check if batch is in sale
      if (!batchService.checkIfBatchInSale(batch)) {
        throw new InvalidStatusException();
      }

      //Validate Quantity
      int lineQuantity = getAndCheckQuantity(product.getQuantity(), batch);
      if (lineQuantity == -1) {
        throw new ConflictingStateException("Quantité invalide");
      }
      // Insert ProductReservation
      ProductReservation productReservation = createProductReservation(
          batch, reservation,
          lineQuantity
      );
      totalPrice += productReservation.getPrice();
      productReservationRepository.save(productReservation);
      // Update quantities in batch
      batch = updateQuantities(lineQuantity, batch);
      batchRepository.save(batch);
    }
    reservation.setTotalPrice(totalPrice);
    reservationRepository.save(reservation);
  }

  /**
   * Gets all reservations of the customer in parameter.
   *
   * @param customer the customer user
   * @return a list of objects containing the details of every reservation
   */
  public List<OneReservationDto> getReservations(User customer) {
    List<Reservation> reservations = reservationRepository.findAllByCustomer(customer);
    return buildReservationsList(reservations, true);
  }

  /**
   * get all reservations.
   *
   * @return list of object containing oneReservationDto
   */
  public List<OneReservationDto> getAllReservations() {
    ReservationStatus status = getReservationStatus("created");
    return buildReservationsList(reservationRepository.findAllByStatus(status), false);
  }

  /**
   * Service method to get one reservation.
   *
   * @param reservationId id of the reservation
   * @return List listing every product in the reservation
   */
  public List<ProductInReservationDto> getOneReservation(
      Long reservationId
  ) {
    Reservation reservation = reservationRepository.findById(reservationId)
        .orElseThrow(() -> new ResourceNotFoundException("La réservation n'existe pas"));

    List<ProductReservation> productReservationList =
        productReservationRepository.findAllByReservation(reservation);
    return buildOneReservationDetailsList(productReservationList);
  }


  private Batch updateQuantities(int quantity, Batch batch) {
    int updatedReservedQ = batch.getReservedQuantity() + quantity;
    batch.setReservedQuantity(updatedReservedQ);
    int updatedAvailableQ = batch.getAvailableQuantity() - quantity;
    batch.setAvailableQuantity(updatedAvailableQ);
    //Check if sold out
    batch = batchService.checkAvailableQuantity(batch);
    return batch;
  }

  private ReservationStatus getReservationStatus(String status) {
    ReservationStatus reservationStatus = new ReservationStatus();
    reservationStatus.setStatus(status);
    return reservationStatus;
  }

  private Reservation createReservation(
      User customer,
      String retrievalDate
  ) {
    Reservation reservation = new Reservation();
    ReservationStatus status = getReservationStatus("created");

    reservation.setStatus(status);
    reservation.setCustomer(customer);
    reservation.setReservationDate(LocalDate.now());
    reservation.setRetrievalDate(LocalDate.parse(retrievalDate));
    reservation.setTotalPrice(0);

    return reservationRepository.save(reservation);
  }

  /**
   * Gets the batch by its id, if it doesn't find, it will delete the reservation.
   *
   * @param id id of the batch to be found
   * @return the batch if found
   */
  private Batch getBatchById(Long id) {
    return batchRepository.findWithLock(id)
        .orElseThrow(() -> {
          return new ResourceNotFoundException();
        });
  }

  private int getAndCheckQuantity(int quantity, Batch batch) {

    if (quantity > batch.getAvailableQuantity()) {
      return -1;
    }

    return quantity;
  }


  private ProductReservation createProductReservation(
      Batch batch,
      Reservation reservation,
      int quantity) {
    ProductReservation productReservation = new ProductReservation();
    productReservation.setBatch(batch);
    productReservation.setReservation(reservation);
    double linePrice = quantity * batch.getUnitPrice();
    productReservation.setPrice(linePrice);
    productReservation.setQuantity(quantity);
    ProductReservationId id = buildId(batch.getId(), reservation.getId());
    productReservation.setId(id);
    return productReservation;
  }

  /**
   * Build the composite id of a product reservation.
   *
   * @param batchId id of batch
   * @param reservationId if of reservation
   * @return an id object
   */
  private ProductReservationId buildId(Long batchId, Long reservationId) {
    ProductReservationId id = new ProductReservationId();
    id.setBatchId(batchId);
    id.setReservationId(reservationId);
    return id;
  }

  private List<OneReservationDto> buildReservationsList(
      List<Reservation> reservations,
      boolean forCustomer
  ) {
    List<OneReservationDto> reservationList = new ArrayList<>();
    reservations.forEach((r) -> {
      OneReservationDto oneReservation = new OneReservationDto();
      List<ProductReservation> lines = productReservationRepository.findAllByReservation(r);
      int totalQuantity = lines.stream()
          .mapToInt(ProductReservation::getQuantity)
          .sum();
      oneReservation.setTotalQuantity(totalQuantity);
      oneReservation.setStatus(r.getStatus().getStatus());
      oneReservation.setId(r.getId());
      oneReservation.setRetrievalDate(r.getRetrievalDate());
      oneReservation.setTotalPrice(r.getTotalPrice());
      oneReservation.setFirstName(r.getCustomer().getFirstName());
      oneReservation.setLastName(r.getCustomer().getLastName());
      if (!forCustomer) {
        oneReservation.setVersion(r.getVersion());
      }
      reservationList.add(oneReservation);
    });
    return reservationList;
  }

  private List<ProductInReservationDto> buildOneReservationDetailsList(
      List<ProductReservation> productReservationList) {
    List<ProductInReservationDto> list = new ArrayList<>();
    productReservationList.forEach((pr) -> {
      ProductInReservationDto dto = new ProductInReservationDto();
      dto.setQuantity(pr.getQuantity());
      Batch batch = pr.getBatch();
      dto.setUnitPrice(batch.getUnitPrice());
      dto.setLinePrice(batch.getUnitPrice() * pr.getQuantity());
      String productName = batch.getProduct().getName();
      String unit = batch.getProduct().getUnit().getUnit();
      dto.setProductName(productName);
      dto.setUnit(unit);
      list.add(dto);
    });
    return list;
  }

  /**
   * Cancels a reservation.
   *
   * @param id id of the reservation
   * @param customer customer making the request
   */
  @Transactional(timeout = 10)
  public void cancelMyReservation(Long id, User customer) {
    Reservation r = reservationRepository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException());

    if (!r.getCustomer().equals(customer)) {
      throw new UnauthorizedActionException();
    }
    if (!"created".equals(r.getStatus().getStatus())) {
      throw new InvalidStatusException();
    }

    cancelOrAbandonOneReservation(r, "canceled");
  }

  private void cancelOrAbandonOneReservation(Reservation r, String newStatus) {
    ReservationStatus status = getReservationStatus(newStatus);
    r.setStatus(status);

    List<ProductReservation> productReservations =
        productReservationRepository.findAllByReservation(r);
    productReservations.forEach((pr) -> {
      Batch b = getBatchById(pr.getBatch().getId());
      b.setAvailableQuantity(b.getAvailableQuantity() + pr.getQuantity());
      b.setReservedQuantity(b.getReservedQuantity() - pr.getQuantity());
      if ("sold_out".equals(b.getStatus().getStatus())) {
        b.setStatus(batchService.getStatus("available"));
      }
      batchRepository.save(b);
    });
    reservationRepository.save(r);
  }


  /**
   * Marks a reservation as abandoned.
   *
   * @param resId said reservation
   */
  @Transactional(timeout = 10)
  public void abandonReservation(Long resId, Long version) {
    Reservation r = reservationRepository.findById(resId)
        .orElseThrow(() -> new ResourceNotFoundException());
    checkVersions(r, version);
    cancelOrAbandonOneReservation(r, "abandoned");
  }

  private void checkVersions(Reservation r, Long version) {
    if (!r.getVersion().equals(version)) {
      throw new OptimisticLockException("Conflits de version détecté");
    }
  }

  /**
   * Marks a reservation as retrieved.
   *
   * @param resId reservation id
   */
  @Transactional(timeout = 10)
  public void markReservationAsRetrieved(Long resId, Long version) {
    Reservation r = reservationRepository.findById(resId)
        .orElseThrow(() -> new ResourceNotFoundException());

    checkVersions(r, version);
    String status = r.getStatus().getStatus();

    if (!"created".equals(status)) {
      throw new InvalidStatusException("La réservation ne peut pas être marquée comme récupérée.");
    }

    completeReservation(r);
  }

  private void completeReservation(Reservation reservation) {
    // Save the sale
    Sale sale = saleService.initiateSale();
    // Get the products of the reservation
    List<ProductReservation> products =
        productReservationRepository.findAllByReservation(reservation);

    if (products.isEmpty()) {
      throw new ResourceNotFoundException("Aucun produit trouvé");
    }

    for (ProductReservation pr : products) {
      saleService.createSaleLine(pr.getBatch(), sale, pr.getQuantity(), pr.getPrice());
      // Update batch quantities
      Batch b = getBatchById(pr.getBatch().getId());
      b.setReservedQuantity(b.getReservedQuantity() - pr.getQuantity());
      b.setSoldQuantity(b.getSoldQuantity() + pr.getQuantity());
      batchRepository.save(b);
    }

    // Update the reservation status
    reservation.setStatus(getReservationStatus("retrieved"));
    reservationRepository.save(reservation);
    // Save the sale total price
    saleService.saveSale(reservation.getTotalPrice(), sale);
  }
}
