package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.ProductReservation;
import be.vinci.ipl.cae.models.entities.Reservation;
import java.util.List;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository of the ProductReservation Entity.
 */
@Repository
public interface ProductReservationRepository extends CrudRepository<ProductReservation, Long> {
  /**
   * Finds all product reservations by reservation.
   *
   * @param r reservation.
   * @return List of ProductReservation objects.
   */
  List<ProductReservation> findAllByReservation(Reservation r);
}
