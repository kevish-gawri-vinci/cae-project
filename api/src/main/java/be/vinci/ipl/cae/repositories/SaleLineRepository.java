package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Product;
import be.vinci.ipl.cae.models.entities.Sale;
import be.vinci.ipl.cae.models.entities.SaleLine;
import java.util.Date;
import java.util.List;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;


/**
 * Repository for the SaleLine entity.
 */
@Repository
public interface SaleLineRepository extends CrudRepository<SaleLine, Long> {
  List<SaleLine> findAll();

  List<SaleLine> findAllBySale(Sale sale);

  List<SaleLine> findSaleLinesByBatch_Product(Product product);

  List<SaleLine> findSaleLinesBySale_DateTimeBetween(Date start, Date end);

  List<SaleLine> findSaleLinesByBatch_ProductAndSale_DateTimeBetween(Product product, Date start, Date end);
}
