package be.vinci.ipl.cae.repositories;

import be.vinci.ipl.cae.models.entities.Unit;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

/**
 * Unit repository.
 */
@Repository
public interface UnitRepository extends CrudRepository<Unit, Long> {
  /**
   * Gets the Unit row in the Unit entity.
   *
   * @param unit unit to be searched.
   * @return the found unit.
   */
  Unit findByUnit(@NotBlank String unit);
}
