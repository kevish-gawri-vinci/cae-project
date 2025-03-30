package be.vinci.ipl.cae.models.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response DTO of producst.
 */
@Data
@NoArgsConstructor
public class ProductDto {
  private String name;
  private String description;
  private String unit;
  private String type;
}
