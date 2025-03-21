package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Controller to handle requests related to users.
 */
@RestController
@RequestMapping("/users")
public class UserController {
  private final UserService userService;

  /**
   * Cnstructor for UserController.
   *
   * @param userService is the injected service.
   */
  public UserController(UserService userService) {
    this.userService = userService;
  }

  /**
   * Controller of the POST /users/me request.
   *
   * @param token is the token sent by the client.
   * @return response 200 si user bien authentifié, 401 si non.
   */
  @PostMapping("/me")
  public ResponseEntity<AuthenticatedUser> updateToken(
      @RequestHeader("Authorization") String token) {
    String extractedToken = token.replace("Bearer ", "");
    String email = userService.verifyJwtToken(extractedToken);

    if (email == null) {
      return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }
    AuthenticatedUser authenticatedUser = new AuthenticatedUser();
    String newToken = userService.createJwtToken(email);
    User user = userService.readOneFromEmail(email);
    String firstName = user.getFirstName();
    String lastname = user.getLastName();
    String address = user.getAddress();
    String password = user.getPassword();
    String phoneNumber = user.getPhoneNumber();
    authenticatedUser.setLastName(lastname);
    authenticatedUser.setAddress(address);
    authenticatedUser.setPhoneNumber(phoneNumber);
    authenticatedUser.setToken(newToken);
    authenticatedUser.setFirstName(firstName);
    return ResponseEntity.ok(authenticatedUser);
  }

  /**
   * Change the user's password.
   *
   * @param request contains "email", "currentPassword", and "newPassword"
   * @return 200 OK if successful, 400 BAD REQUEST otherwise
   */
  @GetMapping("/profile")
  public ResponseEntity<User> getProfile(@RequestHeader("Authorization") String token) {
    String extractedToken = token.replace("Bearer ", "");
    String email = userService.verifyJwtToken(extractedToken);

    if (email == null) {
      return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

    User user = userService.readOneFromEmail(email);
    if (user == null) {
      return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }

    return ResponseEntity.ok(user);
  }

  /**
   * Endpoint to change the password of a user.
   *
   * @param request a map containing:
   *        - "email": the email of the user requesting the password change
   *        - "currentPassword": the user's current password
   *        - "newPassword": the new password to be set
   * @return ResponseEntity<String>:
   *         - 200 OK if the password is successfully changed
   *         - 400 BAD REQUEST if an error occurs (e.g., incorrect password, user not found,
   *           or invalid new password)
   */
  @PostMapping("/change-password")
  public ResponseEntity<String> changePassword(@RequestBody Map<String, String> request) {
    String email = request.get("email");
    String currentPassword = request.get("currentPassword");
    String newPassword = request.get("newPassword");
    System.out.println(request.toString());

    try {
      // Appel à la fonction de changement de mot de passe dans votre service
      userService.changePassword(email, currentPassword, newPassword);
      return ResponseEntity.ok("Mot de passe changé avec succès.");
    } catch (RuntimeException e) {
      return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
    }
  }

}
