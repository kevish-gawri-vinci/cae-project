package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Role entity, will have only 4 rows ["customer", "manager", "producer", "volunteer"].
 */
@Entity
@Table(name = "roles")
@Data
@NoArgsConstructor
public class Role {
  @Id
  private String role;
}
