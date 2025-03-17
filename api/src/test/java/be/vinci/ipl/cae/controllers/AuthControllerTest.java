package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.dtos.LoginCredentials;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MockMvcBuilder;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.server.ResponseStatusException;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.MockMvcBuilder.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@ExtendWith(MockitoExtension.class)
class AuthControllerTest {

    @Mock
    private UserService userService;

    @InjectMocks
    private AuthController authController;


    @Test
    void login_invalidCredentials_ReturnsBadRequest() {
        // Crée des objets de test
        LoginCredentials loginCredentials = new LoginCredentials();
        loginCredentials.setEmail("nonexistent@example.com");
        loginCredentials.setPassword("wrongPassword");

        // Définir ce que userService doit faire quand la méthode `login` est appelée
        when(userService.login(loginCredentials.getEmail(), loginCredentials.getPassword())).thenReturn(null);

        // Tester la méthode `login` du contrôleur
        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            authController.login(loginCredentials);
        });

        // Vérifie que l'exception est bien celle attendue avec un statut UNAUTHORIZED
        assertEquals(HttpStatus.NOT_FOUND, exception.getStatusCode());
    }

    @Test
    void login_validCredentials_ReturnsUnauthorized() {

        LoginCredentials loginCredentials = new LoginCredentials();
        loginCredentials.setEmail("existent@example.com");
        loginCredentials.setPassword("wrongPassword");

        User user = new User();
        user.setEmail("existent@example.com");
        user.setPassword("Password");

        when(userService.readOneFromEmail(loginCredentials.getEmail())).thenReturn(user);

        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            authController.login(loginCredentials);
        });

        assertEquals(HttpStatus.UNAUTHORIZED, exception.getStatusCode());

    }

    @Test
    void login_validCredentials_ReturnsAuthenticatedUser() {
        // Crée des objets de test
        LoginCredentials loginCredentials = new LoginCredentials();
        loginCredentials.setEmail("existing@example.com");
        loginCredentials.setPassword("correctPassword");

        // Créer un utilisateur authentifié simulé
        AuthenticatedUser authenticatedUser = new AuthenticatedUser();
        authenticatedUser.setFirstName("John");
        authenticatedUser.setToken("valid.jwt.token");

        // Définir ce que userService doit faire quand la méthode `login` est appelée
        when(userService.login(loginCredentials.getEmail(),loginCredentials.getPassword())).thenReturn(authenticatedUser);

        // Tester la méthode `login` du contrôleur
        AuthenticatedUser result = authController.login(loginCredentials);

        // Vérifie que l'utilisateur authentifié retourné est correct
        assertNotNull(result);
        assertEquals("John", result.getFirstName());
        assertEquals("valid.jwt.token", result.getToken());
    }
}