package be.vinci.ipl.cae.models.dtos;

import java.util.Date;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Credentials DTO.
 */
@Data
@NoArgsConstructor
public class RegisterCredentials {
  @NotBlank(message = "Title is null or empty")
  private String title;
  @NotBlank(message = "Email is null or empty")
  private String email;
  @NotBlank(message = "Password is null or empty")
  private String password;
  @NotBlank(message = "Address is null or empty")
  private String address;
  @NotBlank(message = "First name is null or empty")
  private String firstName;
  @NotBlank(message = "Last name is null or empty")
  private String lastName;
  @NotBlank(message = "Phone number is null or empty")
  private String phoneNumber;
}
