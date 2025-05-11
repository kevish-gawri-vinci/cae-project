package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Reservation;
import be.vinci.ipl.cae.models.entities.ReservationStatus;
import be.vinci.ipl.cae.models.entities.User;
import java.util.List;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;


/**
 * Repository of the Reservation Entity.
 */
@Repository
public interface ReservationRepository extends CrudRepository<Reservation, Long> {
  /**
   * Fetches all instances by customer.
   *
   * @param customer customer
   * @return List of Reservation objects
   */
  List<Reservation> findAllByCustomer(User customer);

  /**
   * Fetches all instance by status.
   *
   * @param status of the reservation
   * @return list of Reservation Objects
   */
  List<Reservation> findAllByStatus(ReservationStatus status);
}
