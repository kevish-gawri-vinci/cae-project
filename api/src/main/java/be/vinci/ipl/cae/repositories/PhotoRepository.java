package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Photo;
import be.vinci.ipl.cae.models.entities.Product;
import java.util.List;
import java.util.Optional;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;


/**
 * Repository of the Photo entity.
 */
@Repository
public interface PhotoRepository extends CrudRepository<Photo, Long> {
  /**
   * Query to find product.
   *
   * @param product product to be searched for.
   * @return the photo of the picture
   */
  Optional<List<Photo>> findAllByProduct(Product product);

  /**
   * Query to find photos by a product and url.
   *
   * @param product is the product
   * @param url url
   * @return The photo if found
   */
  Optional<Photo> findByProductAndUrl(Product product, String url);
}
