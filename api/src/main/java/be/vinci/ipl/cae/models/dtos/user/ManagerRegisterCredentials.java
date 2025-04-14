package be.vinci.ipl.cae.models.dtos.user;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO of the register credentials of a manager.
 */
@Data
@NoArgsConstructor
public class ManagerRegisterCredentials extends RegisterCredentials {
  private Long requesterId;
}
