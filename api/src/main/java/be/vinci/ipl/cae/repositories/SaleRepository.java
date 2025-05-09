package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Sale;
import org.springframework.data.domain.Sort;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

/**
 * Sale repository.
 */
@Repository
public interface SaleRepository extends CrudRepository<Sale, Long> {

  /**
   * Gets every row in sales table.
   * @return list of sales
   */
  List<Sale> findAll();

  /**
   * Gets every sale by their date.
   * @param dateTimeAfter date time start
   * @param dateTimeBefore date time end
   * @return list of sales
   */
  List<Sale> findAllByDateTimeBetween(Date dateTimeAfter, Date dateTimeBefore);
}
