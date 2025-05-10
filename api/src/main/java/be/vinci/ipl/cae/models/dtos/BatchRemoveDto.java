package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO used to request a stock removal from a batch.
 */
@Data
@NoArgsConstructor
public class BatchRemoveDto {
  @NotNull(message = "Quantité invalide")
  @Min(value = 0, message = "La quantité doit être supérieure à 0")
  private int quantity;

}
