package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Sale;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Sale repository.
 */
@Repository
public interface SaleRepository extends CrudRepository<Sale, Long> {

}
