package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Product line DTO for products array in ReservationDetails.
 */
@Data
@NoArgsConstructor
public class ReservationProductLine {
  @NotBlank
  private Long id;
  @NotBlank
  private int quantity;
}
