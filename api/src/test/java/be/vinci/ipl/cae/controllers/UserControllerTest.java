package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserControllerTest {

    @Mock
    private UserService userService;

    @InjectMocks
    private UserController userController;


    @Test
    void updateToken_validToken_ReturnsAuthenticatedUser() {
        String validToken = "valid.jwt.token";
        String email = "user@example.com";
        String newToken = "new.jwt.token";
        User user = new User();
        user.setFirstName("John");

        when(userService.verifyJwtToken(validToken)).thenReturn(email);
        when(userService.createJwtToken(email)).thenReturn(newToken);
        when(userService.readOneFromEmail(email)).thenReturn(user);

        ResponseEntity<AuthenticatedUser> response = userController.updateToken("Bearer " + validToken);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals(newToken, response.getBody().getToken());
        assertEquals("John", response.getBody().getFirstName());

        verify(userService, times(1)).verifyJwtToken(validToken);
        verify(userService, times(1)).createJwtToken(email);
        verify(userService, times(1)).readOneFromEmail(email);

    }

    @Test
    void updateToken_InvalidToken_ReturnsUnauthorized() {
        // Arrange
        String invalidToken = "invalid.jwt.token";
        when(userService.verifyJwtToken(invalidToken)).thenReturn(null);

        // Act
        ResponseEntity<AuthenticatedUser> response = userController.updateToken("Bearer " + invalidToken);

        // Assert
        assertEquals(HttpStatus.UNAUTHORIZED, response.getStatusCode());
        assertNull(response.getBody());

        // Vérifier les appels aux mocks
        verify(userService, times(1)).verifyJwtToken(invalidToken);
        verifyNoMoreInteractions(userService);
    }
}