package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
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
    authenticatedUser.setToken(newToken);
    authenticatedUser.setFirstName(firstName);
    return ResponseEntity.ok(authenticatedUser);
  }
}
