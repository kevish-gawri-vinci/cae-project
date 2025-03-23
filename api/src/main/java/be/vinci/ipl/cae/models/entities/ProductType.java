package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name="product_types")
@Data
@NoArgsConstructor
public class ProductType {
  @Id
  @GeneratedValue
  private Long id;

  @Column(name = "type", nullable = false)
  private ProductTypes type;
}

enum ProductTypes{
  VEGETABLE("vegetable"),
  FRUIT("fruit"),
  BAKERY("bakery"),
  MEAT("meat"),
  DAIRY("dairy"),
  DRINK("drink"),
  OTHER("other");

  private String value;

  ProductTypes(String value) {
    this.value = value;
  }

  public String getValue() {
    return value;
  }
}
