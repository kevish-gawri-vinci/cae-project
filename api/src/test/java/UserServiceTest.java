import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.repositories.UserRepository;
import java.util.Date;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.interfaces.JWTVerifier;
import com.auth0.jwt.interfaces.Payload;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import be.vinci.ipl.cae.services.UserService;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private BCryptPasswordEncoder passwordEncoder;


    @InjectMocks
    private UserService userService;

    private final String title = "other";
    private final String firstName = "John";
    private final String lastName = "Doe";
    private final String password = "securePassword";
    private final String hashedPassword = "hashedSecurePassword";
    private final String email = "johndoe6@example.com";
    private final String address = "123 Street";
    private final String phoneNumber = "123456789";
    private final Date inscriptionDate = new Date();

    @BeforeEach
    void setUp() {
        lenient().when(passwordEncoder.encode(password)).thenReturn(hashedPassword);
    }

    @Test
    void shouldNotRegisterUserIfEmailAlreadyExists() {
        // Arrange
        User existingUser = new User();
        existingUser.setEmail(email);
        when(userRepository.findByEmail(email)).thenReturn(existingUser);

        // Act
        boolean result = userService.register(title, firstName, lastName, password, address, phoneNumber, inscriptionDate, email);

        // Assert
        assertFalse(result, "L'inscription doit échouer si l'email existe déjà.");
        verify(userRepository, never()).save(any(User.class)); // Vérifie que save n'est pas appelé
    }

    @Test
    void shouldRegisterUserSuccessfully() {
        // Arrange
        when(userRepository.findByEmail(email)).thenReturn(null); // L'utilisateur n'existe pas encore
        when(passwordEncoder.encode(password)).thenReturn(hashedPassword);

        // Act
        boolean result = userService.register(title, firstName, lastName, password, address, phoneNumber, inscriptionDate, email);

        // Assert
        assertTrue(result, "L'inscription doit réussir pour un nouvel utilisateur.");

        verify(userRepository, times(1)).save(any(User.class)); // Vérifie que save est bien appelé
    }



    @Test
    void shouldHandleExceptionDuringRegistration() {
        // Arrange : quand on cherche un utilisateur par email, on lance une exception (simulée)
        when(userRepository.findByEmail(email)).thenThrow(new RuntimeException("Database error"));

        // Act & Assert : Vérifie qu'une RuntimeException est levée
        assertThrows(RuntimeException.class, () ->
                userService.register(title, firstName, lastName, password, address, phoneNumber, inscriptionDate, email)
        );

        // Vérifie que save n'est pas appelé en cas d'erreur
        verify(userRepository, never()).save(any(User.class));
    }

    /** Login tests **/

    @Test
    void loginWithNonExistantEmail() {
        // Arrange : No user of this email should exist
        when(userRepository.findByEmail(email)).thenReturn(null);

        // Assert :  Check if login() returns null
        assertNull(userService.login(email, hashedPassword));

        // Verify : Check if findByEmail is called one time
        verify(userRepository, times(1)).findByEmail(email);
    }

    @Test
    void loginWithWrongPassword(){
        // Arrange : User should exist
        User mockUser = new User();
        mockUser.setPassword(hashedPassword);
        when(userRepository.findByEmail(email)).thenReturn(mockUser);
        // Password should not match
        when(passwordEncoder.matches(password, hashedPassword)).thenReturn(false);

        // Assert : check if login() returns null
        assertNull(userService.login(email, password));

        // Verify : Check if findByEmail is called one time
        verify(userRepository, times(1)).findByEmail(email);
    }

    @Test
    void shouldLoginSuccessfully(){
        // Arrange : Credentials are correct (user exists and password is correct)
        User userMock = new User();
        userMock.setEmail(email);
        userMock.setPassword(hashedPassword);
        userMock.setFirstName(firstName);
        when(userRepository.findByEmail(email)).thenReturn(userMock);
        when(passwordEncoder.matches(password, userMock.getPassword())).thenReturn(true);

        // Assert : check if login() returns a not null response
        AuthenticatedUser result = userService.login(email, password);
        assertNotNull(result.getFirstName());
        assertEquals(result.getFirstName(), firstName);
        assertNotNull(result.getToken());
        // Check if the JWT token is valid
        assertNotNull(userService.verifyJwtToken(result.getToken()));

        // Verify : Check if findByEmail is called one time
        verify(userRepository, times(1)).findByEmail(email);
    }

}
