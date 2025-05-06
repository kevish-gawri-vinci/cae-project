package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.SaleLine;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository for the SaleLine entity.
 */
@Repository
public interface SaleLineRepository extends CrudRepository<SaleLine, Long> {
}
