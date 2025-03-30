package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.ReservationStatus;
import java.util.Optional;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Reservation status repository.
 */
@Repository
public interface ReservationStatusRepository extends CrudRepository<ReservationStatus, Long> {
  /**
   * Gets the status from the ReservationStatus entity.
   *
   * @param status is the status to be searched
   * @return the status
   */
  Optional<ReservationStatus> findByStatus(String status);
}
