package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.user.AuthenticatedUser;
import be.vinci.ipl.cae.models.dtos.user.LoginCredentials;
import be.vinci.ipl.cae.models.dtos.user.ProducerRegisterCredentials;
import be.vinci.ipl.cae.models.dtos.user.RegisterCredentials;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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


  /**
   * Register a new customer.
   *
   * @param credentials the user credentials from the request body.
   */
  @PostMapping("/register")
  public void register(@Valid @RequestBody RegisterCredentials credentials) {
    userService.registerCustomer(credentials);
  }

  /**
   * Login a user.
   *
   * @param credentials the user credentials from the request body
   * @return the authenticated user.
   */
  @PostMapping("/login")
  public AuthenticatedUser login(@Valid @RequestBody LoginCredentials credentials) {
    return userService.login(credentials);
  }


  /**
   * Register a new manager (only for managers).
   */
  @PostMapping("/register/manager")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public void registerNewManager(@Valid @RequestBody RegisterCredentials credentials) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    userService.registerManager(credentials, requester);
  }

  /**
   * Register a new producer (only for managers).
   */
  @PostMapping("/register/producer")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public void registerNewProducer(
      @Valid @RequestBody ProducerRegisterCredentials credentials) {
    userService.registerProducer(credentials);
  }
}
