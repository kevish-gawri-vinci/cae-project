package be.vinci.ipl.cae.models.entities;

import be.vinci.ipl.cae.models.enums.UnitType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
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
  @GeneratedValue
  private Long id;

  @Column(name = "unit")
  private UnitType unit;
}

