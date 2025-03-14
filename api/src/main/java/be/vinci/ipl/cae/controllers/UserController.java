package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/me")
    public ResponseEntity<AuthenticatedUser> updateToken(@RequestHeader("Authorization") String token) {
        String extractedToken = token.replace("Bearer ", "");
        String email = userService.verifyJwtToken(extractedToken);
        System.out.println(email);
        System.out.println("verification token: " + token);

        if (email == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        AuthenticatedUser authenticatedUser = new AuthenticatedUser();
        String newToken = userService.createJwtToken(email);
        User user = userService.readOneFromEmail(email);
        String firstName = user.getFirstName();
        authenticatedUser.setToken(newToken);
        authenticatedUser.setFirstname(firstName);
        return ResponseEntity.ok(authenticatedUser);
    }
}
