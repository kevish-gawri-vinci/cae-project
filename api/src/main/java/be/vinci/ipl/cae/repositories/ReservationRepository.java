package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Reservation;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository of the Reservation Entity.
 */
@Repository
public interface ReservationRepository extends CrudRepository<Reservation, Long> {
}
