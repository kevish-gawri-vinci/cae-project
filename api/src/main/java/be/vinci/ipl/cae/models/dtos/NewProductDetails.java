package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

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
