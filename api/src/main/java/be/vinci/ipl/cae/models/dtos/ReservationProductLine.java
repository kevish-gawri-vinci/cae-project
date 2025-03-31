package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Product line DTO for products array in ReservationDetails.
 */
@Data
@NoArgsConstructor
public class ReservationProductLine {
  @NotBlank(message = "Erreur ID, veuillez contacter un développeur.")
  private Long id;
  @NotBlank(message = "Quantité invalide.")
  @Min(value = 1, message = "Quantité ne peut pas être inférieur à 1")
  private int quantity;
}
