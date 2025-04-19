package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Notification;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository of the Notification entity.
 */
@Repository
public interface NotificationRepository extends CrudRepository<Notification, Long> {

}
