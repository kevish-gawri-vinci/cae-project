package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Product line DTO for products array in ReservationDetails.
 */
@Data
@NoArgsConstructor
public class ReservationProductLine {
  @NotNull(message = "Champs ID invalide")
  private Long id;
  @NotNull(message = "Quantité invalide.")
  @Min(value = 1, message = "Quantité ne peut pas être inférieur à 1")
  private int quantity;
}
