package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.BatchStatus;
import be.vinci.ipl.cae.models.entities.Producer;

import java.time.LocalDate;
import java.util.List;

import be.vinci.ipl.cae.models.entities.Product;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;


/**
 * Repository of the Batch entity.
 */
@Repository
public interface BatchRepository extends CrudRepository<Batch, Long> {
  /**
   * Finds the batch of the producer and the status.
   *
   * @param producer producer.
   * @param status batch status.
   * @return an Iterable of batches.
   */
  Iterable<Batch> findByProducerAndStatus(Producer producer, BatchStatus status);

  /**
   * Finds every batch of the producer.
   *
   * @param producer producer.
   * @return an Iterable of batches.
   */
  Iterable<Batch> findByProducer(Producer producer);
  //  ArrayList<Batch> findByProducerAndStatus(Producer producer, BatchStatus status);

  /**
   * Gets the batches by their status.
   *
   * @param status the status
   * @return an Iterable of batches of the status
   */
  List<Batch> findByStatus(BatchStatus status);

  List<Batch> findAllByProduct(Product product);

  List<Batch> findAllByProductAndDeliveryDateBetween(Product product, LocalDate deliveryDateAfter, LocalDate deliveryDateBefore);
}
