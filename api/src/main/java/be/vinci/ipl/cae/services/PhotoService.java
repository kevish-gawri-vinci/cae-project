package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.dtos.UpdateImageRequest;
import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.Photo;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.repositories.BatchRepository;
import be.vinci.ipl.cae.repositories.PhotoRepository;
import be.vinci.ipl.cae.repositories.ProductRepository;
import com.azure.storage.blob.BlobClientBuilder;
import com.azure.storage.blob.models.BlobHttpHeaders;
import java.io.IOException;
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
 * Service handling the Photo part.
 */
@Service
public class PhotoService {
  private final ProductRepository productRepository;
  private final BatchRepository batchRepository;
  private final PhotoRepository photoRepository;
  private final String blobServiceEndpoint;
  private final String sasToken;
  private final String containerName;

  /**
   * Constructor of the Service.
   *
   * @param photoRepository injected Photo Repository.
   * @param productRepository injected Product Repository.
   * @param batchRepository injected Batch Repository
   */
  public PhotoService(
      PhotoRepository photoRepository,
      ProductRepository productRepository,
      BatchRepository batchRepository,
      @Value("${azure.blob.service-endpoint}") String blobServiceEndpoint,
      @Value("${azure.blob.sas-token}") String sasToken,
      @Value("${azure.blob.container-name}") String containerName) {
    this.photoRepository = photoRepository;
    this.productRepository = productRepository;
    this.batchRepository = batchRepository;
    this.blobServiceEndpoint = blobServiceEndpoint;
    this.sasToken = sasToken;
    this.containerName = containerName;
  }

  /**
   * Get the photos by their product name.
   *
   * @param name name of the product
   * @return a list of String of URL's.
   */
  public List<String> getPhotoByProductName(String name) {
    List<Product> products = searchProductsByName(name);
    return buildUrlList(products);
  }

  private List<String> buildUrlList(List<Product> products) {
    //TODO NE PAS ENVOYER DEUX FOIS LE MEME LIEN 0
    List<String> imageList = new ArrayList<>();
    for (Product product : products) {
      List<Photo> photos = searchPhotosByProduct(product);
      if (photos == null) {
        continue;
      }
      for (Photo p : photos) {
        imageList.add(p.getUrl());
      }
    }
    return imageList;
  }

  private List<Product> searchProductsByName(String name) {
    // TO CHANGE FOR ITERATION 3
    return productRepository.findByNameContainingIgnoreCase(name)
        .orElse(new ArrayList<>());
  }

  private List<Photo> searchPhotosByProduct(Product product) {
    return photoRepository.findAllByProduct(product)
        .orElse(null);
  }

  /**
   * Service method to update the photo of a batch.
   *
   * @param details of the request body.
   * @param requester the user that made the request.
   */
  public void updatePhoto(UpdateImageRequest details, User requester) {
    Batch batch = getBatchByIdIfExists(details.getId());
    checkIfProducerIsOwner(batch, requester);
    checkIfIsValidBatchStatus(batch);
    Photo newPhoto = createNewPhoto(details.getPictureUrl(), batch.getProduct());
    batch.setPhoto(newPhoto);
    batchRepository.save(batch);
  }

  private Batch getBatchByIdIfExists(Long batchId) {
    //TODO UPDATE FOR ITERATION 3
    return batchRepository.findById(batchId)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "Le batch n'existe pas"
        ));
  }

  private void checkIfProducerIsOwner(Batch batch, User producer) {
    if (!batch.getProducer().getId().equals(producer.getId())) {
      //TODO UPDATE FOR ITERATION 3
      throw new ResponseStatusException(
          HttpStatus.CONFLICT,
          "Le lot n'appartient pas à l'utilisateur"
      );
    }
  }

  private void checkIfIsValidBatchStatus(Batch batch) {
    String status = batch.getStatus().getStatus();
    //TODO UPDATE FOR ITERATION 3
    if ("refused".equals(status) || "sold_out".equals(status)) {
      throw new ResponseStatusException(
          HttpStatus.CONFLICT,
          "Le lot n'est pas actif"
      );
    }
  }

  private Photo createNewPhoto(String photoUrl, Product product) {
    Photo photo = new Photo();
    photo.setUrl(photoUrl);
    photo.setProduct(product);
    return photoRepository.save(photo);
  }

  /**
   * Upload an image to a blob on Azure storage with a generated UUID as filename.
   * The image is uploaded to the "images" folder.
   * The original filename is stored in the metadata.
   *
   * @param image is the File to be added.
   * @return the blob url
   */
  public String uploadImageToBlob(MultipartFile image) {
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
