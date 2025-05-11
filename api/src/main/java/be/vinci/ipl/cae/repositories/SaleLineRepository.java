package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.models.entities.SaleLine;
import java.util.Date;
import java.util.List;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;


/**
 * Repository for the SaleLine entity.
 */
@Repository
@SuppressWarnings("PMD.MethodNamingConventions")
public interface SaleLineRepository extends CrudRepository<SaleLine, Long> {

  /**
   * Retrieves sale lines for a specific product via the batch.
   *
   * @param product the product to filter by
   * @return list of sale lines linked to the product
   */
  List<SaleLine> findSaleLinesByBatch_Product(Product product);

  /**
   * Retrieves sale lines for a given product and date range.
   *
   * @param product the product to filter by
   * @param start   start date (inclusive)
   * @param end     end date (inclusive)
   * @return list of sale lines matching the product and date range
   */
  List<SaleLine> findSaleLinesByBatch_ProductAndSale_DateTimeBetween(
      Product product,
      Date start,
      Date end);
}
