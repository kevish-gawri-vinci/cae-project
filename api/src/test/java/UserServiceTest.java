import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.repositories.UserRepository;
import java.util.Date;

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
        System.out.println(result);
        // Assert
        assertTrue(result, "L'inscription doit réussir pour un nouvel utilisateur.");

        User newUser = userRepository.findByEmail(email);
        assertNotNull(newUser);
        assertEquals(newUser.getEmail(), email);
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

}
