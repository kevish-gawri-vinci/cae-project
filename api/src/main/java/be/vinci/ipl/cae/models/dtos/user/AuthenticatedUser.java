package be.vinci.ipl.cae.models.dtos.user;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * AuthenticatedUser DTO.
 */
@Data
@NoArgsConstructor
public class AuthenticatedUser {
  private String firstName;

  private String token;

  private String role;
}
