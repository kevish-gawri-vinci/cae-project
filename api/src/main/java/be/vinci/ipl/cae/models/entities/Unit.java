package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Unit entity for product table.
 */
@Entity
@Table(name="units")
@Data
@NoArgsConstructor
public class Unit {
  @Id
  @GeneratedValue
  private Long id;

  @Column(name = "unit")
  private UnitType unit;
}

/**
 * Enums of different units offered by the app.
 */
enum UnitType {
  KILOGRAM("kg"),
  LITER("l"),
  PIECE("pc");

  private String unit;


  UnitType(String unit) {
    this.unit = unit;
  }

  public String getUnit() {
    return unit;
  }
}