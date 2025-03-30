package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.BatchStatus;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * BatchStatus repository.
 */
@Repository
public interface BatchStatusRepository extends CrudRepository<BatchStatus, Long> {
  /**
   * Gets the row of the status in BatchStatus entity.
   *
   * @param status the status to be searched.
   * @return the status
   */
  BatchStatus findByStatus(String status);
}
