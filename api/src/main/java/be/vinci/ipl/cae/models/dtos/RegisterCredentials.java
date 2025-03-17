package be.vinci.ipl.cae.models.dtos;

import java.util.Date;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Credentials DTO.
 */
@Data
@NoArgsConstructor
public class RegisterCredentials {
  private String title;
  private String email;
  private String password;
  private String address;
  private String firstName;
  private String lastName;
  private String phoneNumber;
  private Date inscriptionDate;
}
