package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.dtos.LoginCredentials;
import be.vinci.ipl.cae.models.dtos.RegisterCredentials;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import java.util.Date;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/**
 * AuthController to handle user authentication.
 */
@RestController
@RequestMapping("/auths")
public class AuthController {

  private final UserService userService;

  /**
   * Constructor for AuthController.
   *
   * @param userService the injected UserService.
   */
  public AuthController(UserService userService) {
    this.userService = userService;
  }

  private boolean isInvalidLoginCredentials(LoginCredentials credentials) {
    return credentials == null
        || credentials.getEmail() == null
        || credentials.getEmail().isBlank()
        || credentials.getPassword() == null
        || credentials.getPassword().isBlank();
  }

  private boolean isInvalidRegisterCredentials(RegisterCredentials credentials) {
    return credentials == null
            || credentials.getEmail() == null
            || credentials.getEmail().isBlank()
            || credentials.getAddress() == null
            || credentials.getAddress().isBlank()
            || credentials.getLastName() == null
            || credentials.getLastName().isBlank()
            || credentials.getFirstName() == null
            || credentials.getFirstName().isBlank()
            || credentials.getPhoneNumber() == null
            || credentials.getPhoneNumber().isBlank()
            || credentials.getPassword() == null
            || credentials.getPassword().isBlank()
            || credentials.getTitle() == null
            || credentials.getTitle().isBlank();
  }

  /**
   * Register a new user.
   *
   * @param credentials the user credentials from the request body.
   * @return an empty success response if the user is created
   */
  @PostMapping("/register")
  public ResponseEntity<User> register(@RequestBody RegisterCredentials credentials) {
    if (isInvalidRegisterCredentials(credentials)) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
    }
    Date inscriptionDate = new Date();
    credentials.setInscriptionDate(inscriptionDate);
    boolean isCreated = userService.register(
            credentials.getTitle(),
            credentials.getFirstName(),
            credentials.getLastName(),
            credentials.getPassword(),
            credentials.getAddress(),
            credentials.getPhoneNumber(),
            credentials.getInscriptionDate(),
            credentials.getEmail());
    if (!isCreated) {
      throw new ResponseStatusException(
              HttpStatus.CONFLICT,
              "Cette adresse email est déjà utilisée"
      );
    }
    return ResponseEntity.ok(null);
  }

  /**
   * Login a user.
   *
   * @param credentials the user credentials from the request body
   * @return the authenticated user.
   */
  @PostMapping("/login")
  public AuthenticatedUser login(@RequestBody LoginCredentials credentials) {
    if (isInvalidLoginCredentials(credentials)) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
    }

    AuthenticatedUser user = userService.login(credentials.getEmail(),
        credentials.getPassword());

    if (user == null) {
      User existeingUser = userService.readOneFromEmail(credentials.getEmail());
      if (existeingUser == null) {
        throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
      } else {
        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Password incorrect");
      }
    }
    return user;
  }

  /**
   * Register a new manager (only for managers).
   *
   * @return an empty success response if the user is created
   */
  @PostMapping("/register/manager")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public String registerNewManager() {
    return "POST register a new Manager";
  }

  /**
   * Register a new producer (only for managers).
   *
   * @role Manager
   * @return an empty success response if the user is created
   */
  @PostMapping("/register/producer")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public String registerNewProducer() {
    return "POST register a new Producer";
  }
}
