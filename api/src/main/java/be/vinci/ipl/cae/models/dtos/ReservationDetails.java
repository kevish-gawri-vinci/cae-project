package be.vinci.ipl.cae.models.dtos;


import jakarta.validation.Valid;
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
  @NotBlank(message = "La date de récupération est invalide")
  private String retrievalDate;
  @NotEmpty(message = "Produits invalides.")
  @Valid
  private List<ReservationProductLine> products;
}
