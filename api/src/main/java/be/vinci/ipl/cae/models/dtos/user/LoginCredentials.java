package be.vinci.ipl.cae.models.dtos.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for login request ("/auth/login").
 */

@Data
@NoArgsConstructor
public class LoginCredentials {
  @NotBlank(message = "Champs email invalide.")
  @Email(message = "Format d'email invalide")
  private String email;

  @NotBlank(message = "Champs password vide ou null")
  private String password;
}
