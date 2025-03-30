package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Product;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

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
}
