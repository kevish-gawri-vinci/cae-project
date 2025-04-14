package be.vinci.ipl.cae.models.dtos.user;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for profile details.
 */
@Data
@NoArgsConstructor
public class ProfileDto {
  private String email;
  private String firstName;
  private String lastName;
  private String phoneNumber;
  private String address;
}
