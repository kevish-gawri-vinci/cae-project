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
import be.vinci.ipl.cae.repositories.ProductRepository;
import be.vinci.ipl.cae.repositories.ProductReservationRepository;
import be.vinci.ipl.cae.repositories.ReservationRepository;
import be.vinci.ipl.cae.repositories.ReservationStatusRepository;
import be.vinci.ipl.cae.repositories.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

@Service
public class ReservationService {
  private final ReservationRepository reservationRepository;
  private final ProductReservationRepository productReservationRepository;
  private final BatchRepository batchRepository;
  private final UserRepository userRepository;
  private final ReservationStatusRepository reservationStatusRepository;
  private final ProductRepository productRepository;

  public ReservationService(ReservationRepository reservationRepository,
                            ProductReservationRepository productReservationRepository,
                            BatchRepository batchRepository,
                            UserRepository userRepository,
                            ReservationStatusRepository reservationStatusRepository, ProductRepository productRepository) {
    this.reservationRepository = reservationRepository;
    this.productReservationRepository = productReservationRepository;
    this.batchRepository = batchRepository;
    this.userRepository = userRepository;
    this.reservationStatusRepository = reservationStatusRepository;
    this.productRepository = productRepository;
  }

  public void finalizeReservation(ReservationDetails details, Long customerId) {
    // Create the reservation row
    Reservation reservation = new Reservation();
    User customer = userRepository.findById(customerId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès interdit"));

    ReservationStatus status = reservationStatusRepository.findByStatus("created")
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Erreur dans l'enregistrement de la réservation"));

    reservation.setStatus(status);
    reservation.setCustomer(customer);
    reservation.setReservationDate(LocalDate.now());
    reservation.setRetrievalDate(LocalDate.parse(details.getRetrievalDate()));
    reservation.setTotalPrice(0);

    reservationRepository.save(reservation);

    double totalPrice = 0;

    // Total price calculation
    List<ReservationProductLine> products = details.getProducts();
    for (int i = 0; i < products.size(); i++) {
      ReservationProductLine product = products.get(i);
      int lineQuantity = product.getQuantity();
      if (lineQuantity <= 0) {
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La quantité ne peut pas être moins de 1");
      }

      Batch batch = batchRepository.findById(product.getId())
          .orElseThrow(() -> {
            reservationRepository.delete(reservation);
            return new ResponseStatusException(HttpStatus.NOT_FOUND, "Le produit ou lot n'existe pas.");
          });

      //Check if batch is in sale
      if (!batch.getStatus().getStatus().equals("available")) {
        throw new ResponseStatusException(HttpStatus.CONFLICT, "Le produit n'est pas en vente");
      }

      // Check if enough in stock
      if (lineQuantity > batch.getAvailableQuantity()) {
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
      batchRepository.save(batch);
    }
    reservation.setTotalPrice(totalPrice);
    reservationRepository.save(reservation);
  }
}
