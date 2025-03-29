package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.dtos.LoginCredentials;
import be.vinci.ipl.cae.models.dtos.ManagerRegisterCredentials;
import be.vinci.ipl.cae.models.dtos.ProducerRegisterCredentials;
import be.vinci.ipl.cae.models.dtos.RegisterCredentials;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import java.util.Date;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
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

  /**
   * Register a new user.
   *
   * @param credentials the user credentials from the request body.
   * @return an empty success response if the user is created
   */
  @PostMapping("/register")
  public ResponseEntity<User> register(@Valid @RequestBody RegisterCredentials credentials) {
//    if (isInvalidRegisterCredentials(credentials)) {
//      throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
//    }
    Date inscriptionDate = new Date();
    boolean isCreated = userService.register(
            credentials.getTitle(),
            credentials.getFirstName(),
            credentials.getLastName(),
            credentials.getPassword(),
            credentials.getAddress(),
            credentials.getPhoneNumber(),
            inscriptionDate,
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
  public ResponseEntity<Object> registerNewManager(@Valid @RequestBody ManagerRegisterCredentials credentials, HttpServletRequest request) {
    // Get the id from the request, set in the filter
    Long requesterId = (Long) request.getAttribute("requesterId");
    credentials.setRequesterId(requesterId);
    System.out.println("Dans le controleur, créateur " + requesterId);
    try{
      boolean isCreated = userService.registerManager(credentials);
      return ResponseEntity.ok(null);
    } catch (ResponseStatusException e) {
      return ResponseEntity.status(e.getStatusCode()).body("Error : " + e.getMessage());
    }

  }

  /**
   * Register a new producer (only for managers).
   *
   * @role Manager
   * @return an empty success response if the user is created
   */
  @PostMapping("/register/producer")
//  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public ResponseEntity<Object> registerNewProducer(@Valid @RequestBody ProducerRegisterCredentials credentials) {
    boolean result = userService.registerProducer(credentials);
    if (!result) {
      throw new ResponseStatusException(HttpStatus.CONFLICT);
    }
    return ResponseEntity.ok(null);
  }
}
