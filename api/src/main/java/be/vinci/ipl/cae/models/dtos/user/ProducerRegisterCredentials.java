package be.vinci.ipl.cae.models.dtos.user;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for Register a producer request.
 */
@Data
@NoArgsConstructor
public class ProducerRegisterCredentials extends RegisterCredentials {
  @NotBlank
  private String companyName;
}
