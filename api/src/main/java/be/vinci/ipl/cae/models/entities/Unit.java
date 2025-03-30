package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Unit entity for product table.
 */
@Entity
@Table(name = "units")
@Data
@NoArgsConstructor
public class Unit {
  @Id
  private String unit;
}

