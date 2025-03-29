package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.ReservationStatus;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ReservationStatusRepository extends CrudRepository<ReservationStatus, Long> {
  /**
   * Gets the status from the ReservationStatus entity.
   *
   * @param status is the status to be searched
   * @return the status
   */
  public Optional<ReservationStatus> findByStatus(String status);
}
