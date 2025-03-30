package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.ProductReservation;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository of the ProductReservation Entity.
 */
@Repository
public interface ProductReservationRepository extends CrudRepository<ProductReservation, Long> {
}
