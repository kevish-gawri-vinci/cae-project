package be.vinci.ipl.cae.services;


import be.vinci.ipl.cae.models.dtos.BatchProposalDto;
import be.vinci.ipl.cae.models.dtos.BatchResponse;
import be.vinci.ipl.cae.models.dtos.PhotoDto;
import be.vinci.ipl.cae.models.dtos.ProductDto;
import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.BatchStatus;
import be.vinci.ipl.cae.models.entities.Photo;
import be.vinci.ipl.cae.models.entities.Producer;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.models.entities.ProductType;
import be.vinci.ipl.cae.models.entities.Unit;
import be.vinci.ipl.cae.repositories.BatchRepository;
import be.vinci.ipl.cae.repositories.BatchStatusRepository;
import be.vinci.ipl.cae.repositories.PhotoRepository;
import be.vinci.ipl.cae.repositories.ProducerRepository;
import be.vinci.ipl.cae.repositories.ProductRepository;
import be.vinci.ipl.cae.repositories.ProductTypeRepository;
import be.vinci.ipl.cae.repositories.UnitRepository;
import com.azure.storage.blob.BlobClientBuilder;
import com.azure.storage.blob.models.BlobHttpHeaders;
import java.io.IOException;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

/**
 * User service.
 */
@Service
public class BatchService {

  private final BatchRepository batchRepository;
  private final ProducerRepository producerRepository;
  private final BatchStatusRepository batchStatusRepository;
  private final ProductRepository productRepository;
  private final ProductTypeRepository productTypeRepository;
  private final UnitRepository unitRepository;
  private final PhotoRepository photoRepository;
  private final String blobServiceEndpoint;
  private final String sasToken;
  private final String containerName;

  /**
   * Constructor of BatchService.
   *
   * @param batchRepository is the repository of Batch.
   */
  BatchService(
      BatchRepository batchRepository,
      ProducerRepository producerRepository,
      BatchStatusRepository batchStatusRepository,
      ProductRepository productRepository,
      ProductTypeRepository productTypeRepository,
      UnitRepository unitRepository,
      PhotoRepository photoRepository,
      @Value("${azure.blob.service-endpoint}") String blobServiceEndpoint,
      @Value("${azure.blob.sas-token}") String sasToken,
      @Value("${azure.blob.container-name}") String containerName) {
    this.producerRepository = producerRepository;
    this.batchRepository = batchRepository;
    this.batchStatusRepository = batchStatusRepository;
    this.productRepository = productRepository;
    this.productTypeRepository = productTypeRepository;
    this.unitRepository = unitRepository;
    this.photoRepository = photoRepository;
    this.blobServiceEndpoint = blobServiceEndpoint;
    this.sasToken = sasToken;
    this.containerName = containerName;
  }

  /**
   * Service method to get past reservations of the producer.
   *
   * @param producerId id of the producer.
   * @return ArrayList of batches.
   */
  public List<BatchResponse> getPastReservations(Long producerId) {
    Producer producer = producerRepository.getProducerById(producerId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès interdit"));

    BatchStatus status = batchStatusRepository.findByStatus("sold_out");
    Iterable<Batch> result = batchRepository.findByProducerAndStatus(producer, status);
    // Prepare response DTO
    return formatBatchResponse(result);
  }

  /**
   * Service method to get every batches made by the producer.
   *
   * @param producerId id of the producer making the request.
   * @return a list of the batches
   */
  public List<BatchResponse> getAllBatches(Long producerId) {
    Producer producer = producerRepository.getProducerById(producerId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès interdit"));

    Iterable<Batch> result = batchRepository.findByProducer(producer);
    // Prepare response DTO
    return formatBatchResponse(result);
  }

  private List<BatchResponse> formatBatchResponse(Iterable<Batch> result) {
    List<BatchResponse> responses = new ArrayList<>();
    result.forEach(batch -> {
      BatchResponse res = new BatchResponse();
      res.setId(batch.getId());
      res.setUnitPrice(batch.getUnitPrice());
      res.setAvailabilityDate(batch.getAvailabilityDate());
      res.setSoldQuantity(batch.getSoldQuantity());
      res.setStock(batch.getAvailableQuantity());
      res.setReservedQuantity(batch.getReservedQuantity());
      res.setStatus(batch.getStatus().getStatus());
      PhotoDto photo = new PhotoDto();
      photo.setUrl(batch.getPhoto().getUrl());
      res.setPhoto(photo);
      ProductDto product = new ProductDto();
      product.setName(batch.getProduct().getName());
      product.setDescription(batch.getProduct().getDescription());
      product.setUnit(batch.getProduct().getUnit().getUnit());
      product.setType(batch.getProduct().getType().getType());
      res.setProduct(product);

      responses.add(res);
    });
    return responses;
  }

  /**
   * Service method to get active reservations of the producer.
   *
   * @param producerId id of the producer.
   * @return ArrayList of batches.
   */
  public List<BatchResponse> getActiveReservations(Long producerId) {
    Producer producer = producerRepository.getProducerById(producerId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès interdit"));

    BatchStatus status = batchStatusRepository.findByStatus("available");
    Iterable<Batch> result = batchRepository.findByProducerAndStatus(producer, status);
    return formatBatchResponse(result);
  }

  /**
   * Service method to add the batch proposal.
   *
   * @param details details of the batch.
   */
  public void addBatch(BatchProposalDto details, Long producerId, MultipartFile image) {
    Batch proposedBatch = new Batch();
    // Search for the product
    Product product = productRepository.findByNameIgnoreCase(details.getProduct().getName())
        .orElseGet(() -> {
          Product productToBeAdded = new Product();
          ProductType type = productTypeRepository.findByType(details.getProduct().getType());
          Unit unit = unitRepository.findByUnit(details.getProduct().getUnit());
          productToBeAdded.setName(details.getProduct().getName());
          productToBeAdded.setDescription(details.getProduct().getDescription());
          productToBeAdded.setType(type);
          productToBeAdded.setUnit(unit);
          productRepository.save(productToBeAdded);
          return productToBeAdded;
        });
    proposedBatch.setProduct(product);
    // Get the producer
    Producer producer = producerRepository.getProducerById(producerId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès interdit"));

    proposedBatch.setProducer(producer);

    BatchStatus status = batchStatusRepository.findByStatus("proposed");
    proposedBatch.setStatus(status);

    proposedBatch.setAvailabilityDate(LocalDate.parse(details.getAvailabilityDate()));
    proposedBatch.setAvailableQuantity(details.getQuantity());
    proposedBatch.setReservedQuantity(0);
    proposedBatch.setSoldQuantity(0);
    proposedBatch.setUnitPrice(details.getUnitPrice());

    Photo photo = new Photo();
    String imageUrl = uploadImageToBlob(image);
    photo.setUrl(imageUrl);
    photo.setProduct(product);
    photoRepository.save(photo);
    proposedBatch.setPhoto(photo);
    proposedBatch.setProducer(producer);
    proposedBatch.setStatus(status);
    batchRepository.save(proposedBatch);
  }

  /**
   * Upload an image to a blob on Azure storage with a generated UUID as filename.
   * The image is uploaded to the "images" folder.
   * The original filename is stored in the metadata.
   *
   * @param image is the File to be added.
   * @return the blob url
   */
  private String uploadImageToBlob(MultipartFile image) {
    String imageUuid = UUID.randomUUID().toString();
    Map<String, String> metadata = new HashMap<>();

    metadata.put("originalFileName", image.getOriginalFilename());
    BlobClientBuilder blobClientBuilder = new BlobClientBuilder()
        .endpoint(blobServiceEndpoint)
        .sasToken(sasToken)
        .containerName(containerName)
        .blobName(imageUuid);

    try {
      blobClientBuilder.buildClient().upload(image.getInputStream(), image.getSize(), true);
      blobClientBuilder.buildClient().setMetadata(metadata);
    } catch (IOException e) {
      throw new RuntimeException(e);
    }
    blobClientBuilder.buildClient()
        .setHttpHeaders(new BlobHttpHeaders().setContentType(image.getContentType()));

    return blobClientBuilder.buildClient().getBlobUrl();
  }
}
