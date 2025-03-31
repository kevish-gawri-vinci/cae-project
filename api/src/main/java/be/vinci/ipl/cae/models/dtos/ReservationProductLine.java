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
  @NotBlank
  private Long id;
  @NotBlank
  @Min(1)
  private int quantity;

  public ReservationProductLine(long l, int i) {
  }
}
