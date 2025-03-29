package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class ReservationProductLine {
  @NotBlank
  private Long id;
  @NotBlank
  private int quantity;
}
