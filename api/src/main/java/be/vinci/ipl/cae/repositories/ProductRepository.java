package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Product;
import jakarta.validation.constraints.NotBlank;
import java.util.List;
import java.util.Optional;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Product repository.
 */
@Repository
public interface ProductRepository extends CrudRepository<Product, Long> {
  /**
   * Check if a product already exists of the name.
   *
   * @param name the name.
   * @return the product if it exists, null otherwise.
   */
  boolean existsByName(@NotBlank String name);

  /**
   * Gets the product from the database it is case insensitive.
   *
   * @param name name to be looked for.
   * @return the product if found, null otherwise.
   */
  Optional<Product> findByNameIgnoreCase(String name);

  /**
   * Gets a list of products that contains the name.
   *
   * @param name parameter to be searched.
   * @return a list of the products.
   */
  List<Product> findByNameContainingIgnoreCase(String name);

//  /**
//  * Gets a list of products that contains the type (case insensitive).
//  *
//  * @param type parameter to be searched.
//  * @return a list of products.
//  */
//  List<Product> findByTypeContainingIgnoreCase(String type); mybe unnesery

}
