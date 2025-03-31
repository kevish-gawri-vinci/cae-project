package be.vinci.ipl.cae.services;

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
  private final UserRepository userRepository;
  private final ReservationStatusRepository reservationStatusRepository;
  private final BatchStatusRepository batchStatusRepository;

  /**
   * Constructor of the service.
   *
   * @param reservationRepository is the injected repository.
   * @param productReservationRepository is the injected repository.
   * @param batchRepository is the injected repository.
   * @param userRepository is the injected repository.
   * @param reservationStatusRepository is the injected repository.
   */
  public ReservationService(ReservationRepository reservationRepository,
                            ProductReservationRepository productReservationRepository,
                            BatchRepository batchRepository,
                            UserRepository userRepository,
                            ReservationStatusRepository reservationStatusRepository, BatchStatusRepository batchStatusRepository) {
    this.reservationRepository = reservationRepository;
    this.productReservationRepository = productReservationRepository;
    this.batchRepository = batchRepository;
    this.userRepository = userRepository;
    this.reservationStatusRepository = reservationStatusRepository;
    this.batchStatusRepository = batchStatusRepository;
  }

  /**
   * Finalize a reservation.
   *
   * @param details details of the reservation.
   * @param customerId is the customer id making the reservation.
   */
  public void finalizeReservation(ReservationDetails details, Long customerId) {
    // Create the reservation row
    Reservation reservation = new Reservation();
    User customer = userRepository.findById(customerId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès interdit"));

    ReservationStatus status = reservationStatusRepository.findByStatus("created")
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.BAD_REQUEST,
            "Erreur dans l'enregistrement de la réservation"
        ));

    reservation.setStatus(status);
    reservation.setCustomer(customer);
    reservation.setReservationDate(LocalDate.now());
    reservation.setRetrievalDate(LocalDate.parse(details.getRetrievalDate()));
    reservation.setTotalPrice(0);

    reservationRepository.save(reservation);

    double totalPrice = 0;

    // Total price calculation
    List<ReservationProductLine> products = details.getProducts();
    for (ReservationProductLine product : products) {
      int lineQuantity = product.getQuantity();
      if (lineQuantity <= 0) {
        throw new ResponseStatusException(
            HttpStatus.BAD_REQUEST,
            "La quantité ne peut pas être moins de 1"
        );
      }

      Batch batch = batchRepository.findById(product.getId())
          .orElseThrow(() -> {
            reservationRepository.delete(reservation);
            return new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Le produit ou lot n'existe pas."
            );
          });

      //Check if batch is in sale
      if (!"available".equals(batch.getStatus().getStatus())) {
        reservationRepository.delete(reservation);
        throw new ResponseStatusException(HttpStatus.CONFLICT, "Le produit n'est pas en vente");
      }

      // Check if enough in stock
      if (lineQuantity > batch.getAvailableQuantity()) {
        reservationRepository.delete(reservation);
        throw new ResponseStatusException(HttpStatus.CONFLICT, "Stock insuffisant.");
      }
      // Insert ProductReservation
      ProductReservation productReservation = new ProductReservation();
      productReservation.setBatch(batch);
      productReservation.setReservation(reservation);
      double linePrice = lineQuantity * batch.getUnitPrice();
      productReservation.setPrice(linePrice);
      productReservation.setQuantity(lineQuantity);
      totalPrice += linePrice;

      // Set the id
      ProductReservationId id = new ProductReservationId();
      id.setBatchId(batch.getId());
      id.setReservationId(reservation.getId());
      productReservation.setId(id);
      productReservationRepository.save(productReservation);

      // Update quantities in batch
      int updatedReservedQ = batch.getReservedQuantity() + lineQuantity;
      batch.setReservedQuantity(updatedReservedQ);
      int updatedAvailableQ = batch.getAvailableQuantity() - lineQuantity;
      batch.setAvailableQuantity(updatedAvailableQ);

      // If stock == 0 set status to sold_out
      if (updatedAvailableQ == 0) {
        BatchStatus newStatus = batchStatusRepository.findByStatus("sold_out");
        batch.setStatus(newStatus);
      }
      batchRepository.save(batch);
    }
    reservation.setTotalPrice(totalPrice);
    reservationRepository.save(reservation);
  }
}
