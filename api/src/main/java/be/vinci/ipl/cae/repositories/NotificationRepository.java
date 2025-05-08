package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Notification;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


/**
 * Repository of the Notification entity.
 */
@Repository
public interface NotificationRepository extends CrudRepository<Notification, Long> {

  /**
   * get all notification of user
   *
   * @param id of user destination
   * @return an iterable of notifications
   */
  List<Notification> findByBatch_Producer_Id(Long id);

}
