package be.vinci.ipl.cae.models.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for login request ("/auth/login")
 */

@Data
@NoArgsConstructor
public class LoginCredentials {
    private String email;
    private String password;
}
