package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for batch proposals.
 */
@Data
@NoArgsConstructor
public class BatchProposalDto {
  @NotNull
  private ProductDto product;

  @NotBlank
  private String availabilityDate;

  @NotNull
  @Min(0)
  private double unitPrice;

  @NotBlank
  private String photoUrl;

  @NotNull
  @Min(1)
  private int quantity;
}
