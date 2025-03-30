package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Producer;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Producer repository.
 */
@Repository
public interface ProducerRepository extends CrudRepository<Producer, Long> {
  /**
   * Gets the producer from the producer entity.
   *
   * @param producerId is the id of the producer.
   * @return the producer, null if not found.
   */
  Producer getProducerById(Long producerId);
}
