package be.vinci.ipl.cae.models.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * AuthenticatedUser DTO.
 */
@Data
@NoArgsConstructor
public class AuthenticatedUser {
  private String firstName;

  private String lastName;

  private String address;

  private String phoneNumber;

  private String email;

  private String token;

  private String role;
}
