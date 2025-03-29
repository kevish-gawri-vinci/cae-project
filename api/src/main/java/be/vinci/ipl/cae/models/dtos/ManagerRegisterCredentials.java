package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class ManagerRegisterCredentials extends RegisterCredentials {
  private Long requesterId;
}
