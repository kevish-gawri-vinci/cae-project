package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Photo;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository of the Photo entity.
 */
@Repository
public interface PhotoRepository extends CrudRepository<Photo, Long> {
}
