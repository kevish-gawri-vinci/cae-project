package be.vinci.ipl.cae.models.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Date;

/**
 * AuthenticatedUser DTO.
 */
@Data
@NoArgsConstructor
public class AuthenticatedUser {

  private String username;
  private String token;
  private String email;
  private String password;
  private String adress;
  private String firstName;
  private String lastName;
  private int phoneNumber;
  private Date inscriptionDate;
}
