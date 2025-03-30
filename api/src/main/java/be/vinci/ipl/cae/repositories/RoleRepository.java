package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Role;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Role repository.
 */
@Repository
public interface RoleRepository extends CrudRepository<Role, Long> {
  /**
   * Finds the role that corresponds to the role in param.
   *
   * @param role role.
   * @return the role.
   */
  Role findByRole(String role);
}
