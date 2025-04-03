import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.dtos.ManagerRegisterCredentials;
import be.vinci.ipl.cae.models.dtos.ProducerRegisterCredentials;
import be.vinci.ipl.cae.models.dtos.RegisterCredentials;
import be.vinci.ipl.cae.models.entities.Manager;
import be.vinci.ipl.cae.models.entities.Producer;
import be.vinci.ipl.cae.models.entities.Role;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.repositories.ManagerRepository;
import be.vinci.ipl.cae.repositories.ProducerRepository;
import be.vinci.ipl.cae.repositories.RoleRepository;
import be.vinci.ipl.cae.repositories.UserRepository;
import java.util.Date;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import be.vinci.ipl.cae.services.UserService;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import javax.swing.text.html.Option;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private RoleRepository roleRepository;

    @Mock
    private ManagerRepository managerRepository;

    @Mock
    private ProducerRepository producerRepository;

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
        RegisterCredentials credentials = new RegisterCredentials();
        credentials.setTitle(title);
        credentials.setEmail(email);
        credentials.setPassword(password);
        credentials.setAddress(address);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        boolean result = userService.registerCustomer(credentials);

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
        RegisterCredentials credentials = new RegisterCredentials();
        credentials.setTitle(title);
        credentials.setEmail(email);
        credentials.setPassword(password);
        credentials.setAddress(address);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        boolean result = userService.registerCustomer(credentials);

        // Assert
        assertTrue(result, "L'inscription doit réussir pour un nouvel utilisateur.");

        verify(userRepository, times(1)).save(any(User.class)); // Vérifie que save est bien appelé
    }



    @Test
    void shouldHandleExceptionDuringRegistration() {
        // Arrange : quand on cherche un utilisateur par email, on lance une exception (simulée)
        when(userRepository.findByEmail(email)).thenThrow(new RuntimeException("Database error"));

        // Act & Assert : Vérifie qu'une RuntimeException est levée
        RegisterCredentials credentials = new RegisterCredentials();
        credentials.setTitle(title);
        credentials.setEmail(email);
        credentials.setPassword(password);
        credentials.setAddress(address);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        assertThrows(RuntimeException.class, () ->
                userService.registerCustomer(credentials)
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
        Role r = new Role();
        userMock.setRole(r);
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

    @Test
    void shouldChangePasswordSuccessfully() {
        // Arrange
        User userMock = new User();
        userMock.setEmail(email);
        userMock.setPassword(hashedPassword);

        when(userRepository.findByEmail(email)).thenReturn(userMock);
        when(passwordEncoder.matches(password, userMock.getPassword())).thenReturn(true);
        when(passwordEncoder.encode("NewSecurePassword123!")).thenReturn("hashedNewPassword");

        // Act
        boolean result = userService.changePassword(email, password, "NewSecurePassword123!");

        // Assert
        assertTrue(result, "Le mot de passe doit être changé avec succès.");
        verify(userRepository, times(1)).save(userMock);
    }

    @Test
    void shouldNotChangePasswordIfOldPasswordIsIncorrect() {
        // Arrange
        User userMock = new User();
        userMock.setEmail(email);
        userMock.setPassword(hashedPassword);

        when(userRepository.findByEmail(email)).thenReturn(userMock);
        when(passwordEncoder.matches("wrongPassword", userMock.getPassword())).thenReturn(false);

        // Act & Assert
        RuntimeException thrown = assertThrows(RuntimeException.class, () ->
                userService.changePassword(email, "wrongPassword", "NewSecurePassword123!"),
            "Changer le mot de passe avec un ancien mot de passe incorrect doit lever une exception.");

        assertEquals("Ancien mot de passe incorrect", thrown.getMessage());
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void shouldNotChangePasswordIfNewPasswordIsTooShort() {
        // Arrange
        User userMock = new User();
        userMock.setEmail(email);
        userMock.setPassword(hashedPassword);

        when(userRepository.findByEmail(email)).thenReturn(userMock);
        when(passwordEncoder.matches(password, userMock.getPassword())).thenReturn(true);

        // Act & Assert
        RuntimeException thrown = assertThrows(RuntimeException.class, () ->
                userService.changePassword(email, password, "short"),
            "Le mot de passe trop court doit lever une exception.");

        assertEquals("Le mot de passe doit contenir au moins 8 caractères", thrown.getMessage());
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void shouldNotChangePasswordIfUserNotFound() {
        // Arrange
        when(userRepository.findByEmail(email)).thenReturn(null);

        // Act & Assert
        RuntimeException thrown = assertThrows(RuntimeException.class, () ->
                userService.changePassword(email, password, "NewSecurePassword123!"),
            "Si l'utilisateur n'existe pas, une exception doit être levée.");

        assertEquals("Utilisateur non trouvé", thrown.getMessage());
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void shouldNotChangePasswordIfFieldsAreEmpty() {
        // Arrange
        User userMock = new User();
        userMock.setEmail(email);
        userMock.setPassword(hashedPassword);
        when(userRepository.findByEmail(email)).thenReturn(userMock);

        // Act & Assert
        assertThrows(RuntimeException.class, () -> userService.changePassword(email, "", "NewSecurePassword123!"),
            "Si l'ancien mot de passe est vide, une exception doit être levée.");

        assertThrows(RuntimeException.class, () -> userService.changePassword(email, password, ""),
            "Si le nouveau mot de passe est vide, une exception doit être levée.");

        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void shouldNotRegisterManagerExistingEmail() {
        // Arrange
        ManagerRegisterCredentials credentials = new ManagerRegisterCredentials();
        credentials.setTitle(title);
        credentials.setEmail(email);
        credentials.setPassword(password);
        credentials.setAddress(address);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        credentials.setRequesterId(9999L);
        User existingUser = new User();
        existingUser.setEmail(email);
        when(userRepository.findByEmail(email)).thenReturn(existingUser);

        // Act
        assertThrows(RuntimeException.class, () -> userService.registerManager(credentials));
    }

    @Test
    void shouldNotRegisterWithNonExistingCreator() {
        ManagerRegisterCredentials credentials = new ManagerRegisterCredentials();
        credentials.setTitle(title);
        credentials.setEmail(email);
        credentials.setPassword(password);
        credentials.setAddress(address);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        credentials.setRequesterId(9999L);
        when(userRepository.findByEmail(email)).thenReturn(null);

        // Act
        when(managerRepository.findManagerById(credentials.getRequesterId())).thenReturn(null);

        // Assert
        assertThrows(RuntimeException.class, () -> userService.registerManager(credentials));
    }

    @Test
    void shouldRegisterManagerSuccessfully() {
        ManagerRegisterCredentials credentials = new ManagerRegisterCredentials();
        credentials.setTitle(title);
        credentials.setEmail(email);
        credentials.setPassword(password);
        credentials.setAddress(address);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        credentials.setRequesterId(99L);
        when(userRepository.findByEmail(email)).thenReturn(null);

        // Act
        Manager creator = new Manager();
        Manager newManager = new Manager();
        when(managerRepository.findManagerById(credentials.getRequesterId())).thenReturn(creator);

        assertDoesNotThrow(() -> userService.registerManager(credentials));

        // Assert
        verify(managerRepository, times(1)).save(any(Manager.class));
    }

    @Test
    void shouldNotRegisterProducerExistingEmail() {
        // Arrange
        ProducerRegisterCredentials credentials = new ProducerRegisterCredentials();
        credentials.setTitle(title);
        credentials.setEmail(email);
        credentials.setPassword(password);
        credentials.setAddress(address);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        User existingUser = new User();
        existingUser.setEmail(email);
        when(userRepository.findByEmail(email)).thenReturn(existingUser);

        // Act
        assertFalse(userService.registerProducer(credentials));
    }

    @Test
    void shouldNotRegisterProducerIfExceptionIsThrown() {
        ProducerRegisterCredentials credentials = new ProducerRegisterCredentials();
        credentials.setTitle(title);
        credentials.setEmail(email);
        credentials.setPassword(password);
        credentials.setAddress(address);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        when(userRepository.findByEmail(email)).thenReturn(null);

        // Act
        when(producerRepository.save(any(Producer.class))).thenThrow(RuntimeException.class);

        // Assert
        assertThrows(RuntimeException.class, () -> userService.registerProducer(credentials));
    }

    @Test
    void shouldRegisterProducerSuccessfully() {
        ProducerRegisterCredentials credentials = new ProducerRegisterCredentials();
        credentials.setTitle(title);
        credentials.setEmail(email);
        credentials.setPassword(password);
        credentials.setAddress(address);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        when(userRepository.findByEmail(email)).thenReturn(null);

        // Act
        assertTrue(userService.registerProducer(credentials));

        // Assert
        verify(producerRepository, times(1)).save(any(Producer.class));
    }

}
