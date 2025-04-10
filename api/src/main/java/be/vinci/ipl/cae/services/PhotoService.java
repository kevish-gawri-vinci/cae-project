package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.dtos.UpdateImageRequest;
import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.Photo;
import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.repositories.BatchRepository;
import be.vinci.ipl.cae.repositories.PhotoRepository;
import be.vinci.ipl.cae.repositories.ProductRepository;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

/**
 * Service handling the Photo part.
 */
@Service
public class PhotoService {
  private final ProductRepository productRepository;
  private final BatchRepository batchRepository;
  private final PhotoRepository photoRepository;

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
      BatchRepository batchRepository) {
    this.photoRepository = photoRepository;
    this.productRepository = productRepository;
    this.batchRepository = batchRepository;
  }

  /**
   * Get the photos by their product name.
   *
   * @param name name of the product
   * @return a list of String of URL's.
   */
  public List<String> getPhotoByProductName(String name) {
    List<Product> products = productRepository.findByNameContainingIgnoreCase(name);
    if (products.isEmpty()) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Aucune image trouvée");
    }
    List<String> imageList = new ArrayList<>();
    for (Product product : products) {
      List<Photo> p = photoRepository.findByProduct(product);
      for (Photo photo : p) {
        imageList.add(photo.getUrl());
      }
    }
    return imageList;
  }

  /**
   * Service method to update the photo of a batch.
   *
   * @param details of the request body.
   * @param requesterId id of the producer that made the request.
   */
  public void updatePhoto(UpdateImageRequest details, Long requesterId) {
    Batch batch = batchRepository.findById(details.getId())
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND, "Le lot n'existe pas."));
    if (!Objects.equals(batch.getProducer().getId(), requesterId)) {
      throw new ResponseStatusException(
          HttpStatus.CONFLICT, "Le lot n'appartient pas au producteur.");
    }
    if (Objects.equals(
        batch.getStatus().getStatus(), "sold_out")
        ||
        Objects.equals(batch.getStatus().getStatus(), "refused"
    )) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "Le lot ne peut plus être modifié");
    }
    Photo photo = batch.getPhoto();
    photo.setUrl(details.getPictureUrl());
    batchRepository.save(batch);
  }

}
