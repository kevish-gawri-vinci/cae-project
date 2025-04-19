package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.dtos.OneReservationDto;
import be.vinci.ipl.cae.models.dtos.ProductInReservationDto;
import be.vinci.ipl.cae.models.dtos.ReservationDetails;
import be.vinci.ipl.cae.models.dtos.ReservationProductLine;
import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.BatchStatus;
import be.vinci.ipl.cae.models.entities.ProductReservation;
import be.vinci.ipl.cae.models.entities.ProductReservationId;
import be.vinci.ipl.cae.models.entities.Reservation;
import be.vinci.ipl.cae.models.entities.ReservationStatus;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.repositories.BatchRepository;
import be.vinci.ipl.cae.repositories.BatchStatusRepository;
import be.vinci.ipl.cae.repositories.ProductReservationRepository;
import be.vinci.ipl.cae.repositories.ReservationRepository;
import be.vinci.ipl.cae.repositories.ReservationStatusRepository;
import be.vinci.ipl.cae.repositories.UserRepository;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

/**
 * Reservation service.
 */
@Service
public class ReservationService {
  private final ReservationRepository reservationRepository;
  private final ProductReservationRepository productReservationRepository;
  private final BatchRepository batchRepository;
  private final BatchService batchService;
  private final UserRepository userRepository;
  private final ReservationStatusRepository reservationStatusRepository;
  private final BatchStatusRepository batchStatusRepository;

  /**
   * Constructor of the service.
   *
   * @param reservationRepository        is the injected repository.
   * @param productReservationRepository is the injected repository.
   * @param batchRepository              is the injected repository.
   * @param userRepository               is the injected repository.
   * @param reservationStatusRepository  is the injected repository.
   */
  public ReservationService(ReservationRepository reservationRepository,
                            ProductReservationRepository productReservationRepository,
                            BatchRepository batchRepository, BatchService batchService,
                            UserRepository userRepository,
                            ReservationStatusRepository reservationStatusRepository,
                            BatchStatusRepository batchStatusRepository) {
    this.reservationRepository = reservationRepository;
    this.productReservationRepository = productReservationRepository;
    this.batchRepository = batchRepository;
    this.batchService = batchService;
    this.userRepository = userRepository;
    this.reservationStatusRepository = reservationStatusRepository;
    this.batchStatusRepository = batchStatusRepository;
  }

  /**
   * Finalize a reservation.
   *
   * @param details    details of the reservation.
   * @param customer is the user making the reservation.
   */
  public void finalizeReservation(ReservationDetails details, User customer) {
    Reservation reservation = createReservation(customer, details.getRetrievalDate());
    double totalPrice = 0;
    // Total price calculation
    List<ReservationProductLine> products = details.getProducts();
    for (ReservationProductLine product : products) {

      Batch batch = getBatchById(product.getId(), reservation);
      // Check if batch is in sale
      if (!checkIfBatchInSale(batch)) {
        //TODO THROW EXCEPTION ITERATION 3
        reservationRepository.delete(reservation);
        throw new ResponseStatusException(HttpStatus.CONFLICT, "Le produit n'est pas en vente");
      }

      //Validate Quantity
      int lineQuantity = getAndCheckQuantity(product.getQuantity(), batch);
      if (lineQuantity == -1) {
        //todo ITERATION 3 EXCEPTION
        reservationRepository.delete(reservation);
        throw new ResponseStatusException(
          HttpStatus.BAD_REQUEST,
        "Quantité invalide");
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

  private Batch checkAvailableQuantity(Batch batch) {
    if (batch.getAvailableQuantity() == 0) {
      BatchStatus newStatus = batchService.getStatus("sold_out");
      batch.setStatus(newStatus);
    }
    return batch;
  }

  private Batch updateQuantities(int quantity, Batch batch) {
    int updatedReservedQ = batch.getReservedQuantity() + quantity;
    batch.setReservedQuantity(updatedReservedQ);
    int updatedAvailableQ = batch.getAvailableQuantity() - quantity;
    batch.setAvailableQuantity(updatedAvailableQ);
    //Check if sold out
    batch = checkAvailableQuantity(batch);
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
   * @param reservation reservation to be deleted if not found
   * @return the batch if found
   */
  private Batch getBatchById(Long id, Reservation reservation) {
    return batchRepository.findById(id)
        .orElseThrow(() -> {
          reservationRepository.delete(reservation);
          //TODO CHANGE FOR ITERATION 3
          return new ResponseStatusException(
              HttpStatus.NOT_FOUND,
              "Le produit ou lot n'existe pas.");
        });
  }

  private int getAndCheckQuantity(int quantity, Batch batch) {
    if (quantity <= 0) {
      return -1;
      //TODO CHANGE FOR ITERATION 3

    }

    if (quantity > batch.getAvailableQuantity()) {
      return -1;
      //throw new ResponseStatusException(HttpStatus.CONFLICT, "Stock insuffisant.");
    }

    return quantity;
  }

  private boolean checkIfBatchInSale(Batch batch) {
    // reservationRepository.delete(reservation);
    return "available".equals(batch.getStatus().getStatus());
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

  /**
   * Gets all reservations of the customer in parameter.
   *
   * @param customer the customer user
   * @return a list of objects containing the details of every reservation
   */
  public List<OneReservationDto> getReservations(User customer) {
    List<Reservation> reservations = reservationRepository.findAllByCustomer(customer);
    return buildReservationsList(reservations);
  }

  private List<OneReservationDto> buildReservationsList(List<Reservation> reservations) {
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
      reservationList.add(oneReservation);
    });
    return reservationList;
  }

  /**
   * Service method to get one reservation.
   *
   * @param customer user making the request
   * @param reservationId id of the reservation
   * @return List listing every product in the reservation
   */
  public List<ProductInReservationDto> getOneReservation(
      User customer,
      Long reservationId
  ) {
    Reservation reservation = reservationRepository.findById(reservationId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

    if (!reservation.getCustomer().equals(customer)) {
      throw new ResponseStatusException(HttpStatus.CONFLICT);
    }

    List<ProductReservation> productReservationList =
        productReservationRepository.findAllByReservation(reservation);
    return buildOneReservationDetailsList(productReservationList);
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
      dto.setProductName(productName);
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
  public void cancelOneReservation(Long id, User customer) {
    Reservation r = reservationRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

    if (!r.getCustomer().equals(customer)) {
      throw new ResponseStatusException(HttpStatus.CONFLICT);
    }
    if (!"created".equals(r.getStatus().getStatus())) {
      throw new ResponseStatusException(HttpStatus.CONFLICT);
    }
    ReservationStatus status = getReservationStatus("canceled");
    r.setStatus(status);

    List<ProductReservation> productReservations =
        productReservationRepository.findAllByReservation(r);
    productReservations.forEach((pr) -> {
      Batch b = pr.getBatch();
      b.setAvailableQuantity(b.getAvailableQuantity() + pr.getQuantity());
      b.setReservedQuantity(b.getReservedQuantity() - pr.getQuantity());
      if ("sold_out".equals(b.getStatus().getStatus())) {
        b.setStatus(batchService.getStatus("available"));
      }
      batchRepository.save(b);
    });
    reservationRepository.save(r);
  }
}
