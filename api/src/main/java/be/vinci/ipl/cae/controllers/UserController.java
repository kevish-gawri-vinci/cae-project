package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.user.AuthenticatedUser;
import be.vinci.ipl.cae.models.dtos.user.PasswordChangeDto;
import be.vinci.ipl.cae.models.dtos.user.ProfileDto;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Controller to handle requests related to users.
 */
@RestController
@RequestMapping("/user")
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
   * @return an authenticated user with an updated token.
   */
  @PostMapping("/me")
  @PreAuthorize("hasAnyRole('ROLE_CUSTOMER', 'ROLE_PRODUCER', 'ROLE_MANAGER', 'ROLE_VOLUNTEER')")
  public AuthenticatedUser updateToken() {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    return userService.refreshSession(requester);
  }

  /**
   * Change the user's password.
   *
   * @return 200 OK if successful, 400 BAD REQUEST otherwise
   */
  @GetMapping("/profile")
  @PreAuthorize("hasAnyRole('ROLE_CUSTOMER', 'ROLE_PRODUCER', 'ROLE_MANAGER')")
  public ProfileDto getProfile() {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    return userService.getProfileData(requester);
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
  @PreAuthorize("hasAnyRole('ROLE_CUSTOMER', 'ROLE_MANAGER', 'ROLE_PRODUCER')")
  public void changePassword(@Valid @RequestBody PasswordChangeDto request) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    userService.changePassword(request, requester);
  }
}
