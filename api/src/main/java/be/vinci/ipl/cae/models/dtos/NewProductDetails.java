package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for the product object mapped from /products/add request.
 */
@Data
@NoArgsConstructor
public class NewProductDetails {
  @NotBlank
  private String name;
  @NotBlank
  private String description;
  @NotBlank
  private String unit;
  @NotBlank
  private String type;
}
