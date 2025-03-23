package be.vinci.ipl.cae.models.entities;

import be.vinci.ipl.cae.models.enums.ProductTypes;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * ProducType entity.
 */
@Entity
@Table(name = "product_types")
@Data
@NoArgsConstructor
public class ProductType {
  @Id
  @GeneratedValue
  private Long id;

  @Column(name = "type", nullable = false)
  private ProductTypes type;
}

