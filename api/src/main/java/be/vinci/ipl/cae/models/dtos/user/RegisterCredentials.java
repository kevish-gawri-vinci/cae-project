package be.vinci.ipl.cae.models.dtos.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Credentials DTO.
 */
@Data
@NoArgsConstructor
public class RegisterCredentials {
  @NotBlank(message = "Champs de civilité vide")
  private String title;
  @NotBlank(message = "Champs d'email vide")
  @Email(message = "Format d'email invalide")
  private String email;
  @NotBlank(message = "Password is null or empty")
  @Pattern(
      regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^\\w\\s]).{8,}$",
      message = "Le mot de passe doit contenir au moins 8 caractères, "
          + "une majuscule, une minuscule, un chiffre et un caractère spécial."
  )
  private String password;
  @NotBlank(message = "Champs d'adresse vide")
  private String address;
  @NotBlank(message = "Champs de prénom vide")
  private String firstName;
  @NotBlank(message = "Champs de nom de famille vide")
  private String lastName;
  @NotBlank(message = "Champs de numéro de téléphone vide")
  private String phoneNumber;
}
