package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * FinalizeSaleDto for request of finalising sales.
 */
@Data
@NoArgsConstructor
public class FinalizeSaleDto {
  @NotNull
  private Long batchId;
  @NotNull
  @Min(value = 1, message = "Quantité invalide")
  private int quantity;
}
