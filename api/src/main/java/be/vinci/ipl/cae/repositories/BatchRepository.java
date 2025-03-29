package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.BatchStatus;
import be.vinci.ipl.cae.models.entities.Producer;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

/**
 * Repository of the Batch entity.
 */
@Repository
public interface BatchRepository extends CrudRepository<Batch, Long> {
  Iterable<Batch> findByProducerAndStatus(Producer producer, BatchStatus status);
//  ArrayList<Batch> findByProducerAndStatus(Producer producer, BatchStatus status);
}
