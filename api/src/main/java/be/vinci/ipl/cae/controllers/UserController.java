package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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

  // Extracted method to handle token verification and user retrieval
  private String extractAndVerifyToken(String token) {
    String extractedToken = token.replace("Bearer ", "");
    return userService.verifyJwtToken(extractedToken);
  }

  /**
   * Controller of the POST /users/me request.
   *
   * @return response 200 si user bien authentifié, 401 si non.
   */
  @PostMapping("/me")
  @PreAuthorize("hasRole('ROLE_CUSTOMER')")
  public ResponseEntity<AuthenticatedUser> updateToken(
      HttpServletRequest request) {

    Long userId = (Long) request.getAttribute("requesterId");

    AuthenticatedUser authenticatedUser = userService.UpdateToken(userId);

    return ResponseEntity.ok(authenticatedUser);
  }

  /**
   * Change the user's password.
   *
   * @return 200 OK if successful, 400 BAD REQUEST otherwise
   */
  @GetMapping("/profile")
  @PreAuthorize("hasAnyRole('ROLE_CUSTOMER', 'ROLE_PRODUCER', 'ROLE_MANAGER')")
  public ResponseEntity<AuthenticatedUser> getProfile(HttpServletRequest request) {
    Long userId = (Long) request.getAttribute("requesterId");

    AuthenticatedUser authenticatedUser = userService.getProfile(userId);

    return ResponseEntity.ok(authenticatedUser);
  }

  /**
   * Endpoint to change the password of a user.
   *
   * @param request a map containing:
   *                - "email": the email of the user requesting the password change
   *                - "currentPassword": the user's current password
   *                - "newPassword": the new password to be set
   */
  @PostMapping("/change-password")
  @PreAuthorize("hasRole('ROLE_CUSTOMER')")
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
