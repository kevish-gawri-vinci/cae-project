package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.dtos.BatchResponse;
import be.vinci.ipl.cae.models.dtos.PhotoResponse;
import be.vinci.ipl.cae.models.dtos.ProductResponse;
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
import java.util.Iterator;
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

  public List<BatchResponse> getPastReservations(Long producerId) {
    Producer producer = producerRepository.getProducerById(producerId);
    if (producer == null){
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès interdit");
    }
    BatchStatus status = batchStatusRepository.findByStatus("sold_out");
    Iterable<Batch> result = batchRepository.findByProducerAndStatus(producer, status);
    // Prepare response DTO
    ArrayList<BatchResponse> responses = formatBatchResponse(result);
    return responses;
  }

  private ArrayList<BatchResponse> formatBatchResponse(Iterable<Batch> result) {
    ArrayList<BatchResponse> responses = new ArrayList<>();
    result.forEach((batch -> {
      BatchResponse res = new BatchResponse();
      res.setId(batch.getId());
      res.setUnitPrice(batch.getUnitPrice());
      res.setAvailabilityDate(batch.getAvailabilityDate());
      res.setSoldQuantity(batch.getSoldQuantity());
      res.setStock(batch.getAvailableQuantity());
      res.setReservedQuantity(batch.getReservedQuantity());
      res.setStatus(batch.getStatus().getStatus());
      PhotoResponse photo = new PhotoResponse();
      photo.setUrl(batch.getPhoto().getUrl());
      res.setPhoto(photo);
      ProductResponse product = new ProductResponse();
      product.setId(batch.getProduct().getId());
      product.setName(batch.getProduct().getName());
      product.setDescription(batch.getProduct().getDescription());
      product.setUnit(batch.getProduct().getUnit().getUnit());
      product.setType(batch.getProduct().getType().getType());
      res.setProduct(product);

      responses.add(res);
    }));
    return responses;
  }

  public List<BatchResponse> getActiveReservations(Long producerId) {
    Producer producer = producerRepository.getProducerById(producerId);
    if (producer == null){
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès interdit");
    }
    BatchStatus status = batchStatusRepository.findByStatus("available");
    Iterable<Batch> result = batchRepository.findByProducerAndStatus(producer, status);
    ArrayList<BatchResponse> responses = formatBatchResponse(result);
    return responses;
  }

}
