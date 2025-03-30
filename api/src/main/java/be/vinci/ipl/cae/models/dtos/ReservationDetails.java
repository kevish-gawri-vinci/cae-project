package be.vinci.ipl.cae.models.dtos;


import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Reservation details DTO for /batches/finalize request.
 */
@Data
@NoArgsConstructor
public class ReservationDetails {
  @NotBlank
  private String retrievalDate;
  @NotEmpty
  private List<ReservationProductLine> products;
}
