package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Photo;
import be.vinci.ipl.cae.models.entities.Product;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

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
  List<Photo> findByProduct(Product product);
}
