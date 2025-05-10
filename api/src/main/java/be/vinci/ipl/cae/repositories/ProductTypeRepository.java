package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.ProductType;
import java.util.List;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Product type repository.
 */
@Repository
public interface ProductTypeRepository extends CrudRepository<ProductType, Long> {

  /**
   * Gets the type from the ProductType entity.
   *
   * @param type type to be searched
   * @return the product type.
   */
  ProductType findByType(String type);

  /**
   * Gets all product type.
   *
   * @return list of product type
   */
  @Override
  List<ProductType> findAll();
}
