package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Entity;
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
  private String type;
}

