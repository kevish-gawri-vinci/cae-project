package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Manager;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Manager repository.
 */
@Repository
public interface ManagerRepository extends CrudRepository<Manager, Long> {
  /**
   * Gets the manager from the Manager table.
   *
   * @param id is the id of the user.
   * @return the Manager if it's in the table, null otherwise.
   */
  Manager findManagerById(@NotBlank Long id);
}
