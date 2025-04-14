package be.vinci.ipl.cae.models.dtos.user;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for password change.
 */
@Data
@NoArgsConstructor
public class PasswordChangeDto {
  @NotBlank(message = "Champs du mot de passe actuel invalide.")
  private String currentPassword;

  @NotBlank(message = "Champs du nouveau mot de passe invalide.")
  private String newPassword;
}
