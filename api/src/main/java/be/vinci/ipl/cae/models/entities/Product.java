package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Product entity, will be used in batches.
 */
@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
public class Product {
  @Id
  @GeneratedValue
  private Long id;

  @Column(name = "name", unique = true, nullable = false)
  private String name;

  @Column(name = "description", nullable = false)
  private String description;

  @ManyToOne
  @JoinColumn(name="unit", nullable = false)
  private Unit unit;

  @ManyToOne
  @JoinColumn(name="type", nullable = false)
  private ProductType type;
}
