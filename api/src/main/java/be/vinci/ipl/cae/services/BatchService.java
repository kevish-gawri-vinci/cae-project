package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.BatchStatus;
import be.vinci.ipl.cae.models.entities.Producer;
import be.vinci.ipl.cae.repositories.BatchRepository;
import be.vinci.ipl.cae.repositories.BatchStatusRepository;
import be.vinci.ipl.cae.repositories.ProducerRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

/**
 * User service.
 */
@Service
public class BatchService {

  private final BatchRepository batchRepository;
  private final ProducerRepository producerRepository;
  private final BatchStatusRepository batchStatusRepository;

  /**
   * Constructor of BatchService.
   *
   * @param batchRepository is the repository of Batch.
   */
  BatchService(BatchRepository batchRepository, ProducerRepository producerRepository, BatchStatusRepository batchStatusRepository) {
    this.producerRepository = producerRepository;
    this.batchRepository = batchRepository;
    this.batchStatusRepository = batchStatusRepository;
  }

  public List<Batch> getPastReservations(Long producerId) {
    Producer producer = producerRepository.getProducerById(producerId);
    if (producer == null){
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès interdit");
    }
    BatchStatus status = batchStatusRepository.findByStatus("sold_out");
    ArrayList<Batch> result = batchRepository.findByProducerAndStatus(producer, status);
    return result;
  }

  public List<Batch> getActiveReservations(Long producerId) {
    Producer producer = producerRepository.getProducerById(producerId);
    if (producer == null){
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès interdit");
    }
    BatchStatus status = batchStatusRepository.findByStatus("available");
    ArrayList<Batch> result = batchRepository.findByProducerAndStatus(producer, status);
    return result;
  }

}
