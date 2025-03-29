package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
public class ReservationDetails {
  @NotBlank
  private String retrievalDate;
  @NotEmpty
  private List<ReservationProductLine> products;
}
