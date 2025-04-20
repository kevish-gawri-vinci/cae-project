import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;


import be.vinci.ipl.cae.exceptions.ConflictingStateException;
import be.vinci.ipl.cae.exceptions.IncorrectPasswordException;
import be.vinci.ipl.cae.exceptions.ResourceNotFoundException;
import be.vinci.ipl.cae.models.dtos.user.AuthenticatedUser;
import be.vinci.ipl.cae.models.dtos.user.LoginCredentials;
import be.vinci.ipl.cae.models.dtos.user.PasswordChangeDto;
import be.vinci.ipl.cae.models.dtos.user.ProducerRegisterCredentials;
import be.vinci.ipl.cae.models.dtos.user.ProfileDto;
import be.vinci.ipl.cae.models.dtos.user.RegisterCredentials;
import be.vinci.ipl.cae.models.entities.Manager;
import be.vinci.ipl.cae.models.entities.Producer;
import be.vinci.ipl.cae.models.entities.Role;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.repositories.ManagerRepository;
import be.vinci.ipl.cae.repositories.ProducerRepository;
import be.vinci.ipl.cae.repositories.RoleRepository;
import be.vinci.ipl.cae.repositories.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import be.vinci.ipl.cae.services.UserService;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import java.util.Date;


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
    void shouldNotLogin_WhenUserDoesntExist() {
        LoginCredentials credentials = new LoginCredentials();
        credentials.setEmail(email);
        credentials.setPassword(password);

        when(userRepository.findByEmail(email)).thenReturn(null);

        assertThrows(ResourceNotFoundException.class, () -> userService.login(credentials));
    }

    @Test
    void shouldNotLogin_WhenWrongPassword() {
        LoginCredentials credentials = new LoginCredentials();
        credentials.setEmail(email);
        credentials.setPassword(password);
        User user = new User();
        user.setEmail(email);
        user.setPassword(hashedPassword);

        when(userRepository.findByEmail(email)).thenReturn(user);
        when(passwordEncoder.matches(credentials.getPassword(), user.getPassword())).thenReturn(false);

        assertThrows(IncorrectPasswordException.class, () -> userService.login(credentials));
    }

    @Test
    void shouldLogin_WhenCorrectCredentials() {
        LoginCredentials credentials = new LoginCredentials();
        credentials.setEmail(email);
        credentials.setPassword(password);
        User user = new User();
        user.setEmail(email);
        user.setPassword(hashedPassword);
        Role role = new Role();
        role.setRole("customer");
        user.setRole(role);
        user.setFirstName(firstName);
        when(userRepository.findByEmail(email)).thenReturn(user);
        when(passwordEncoder.matches(credentials.getPassword(), user.getPassword())).thenReturn(true);

        AuthenticatedUser authenticatedUser = userService.login(credentials);
        System.out.println(authenticatedUser);
        assertNotNull(authenticatedUser);
    }

    @Test
    void shouldRefreshSession_WhenTokenIsValid() {
        User user = new User();
        user.setEmail(email);
        user.setFirstName(firstName);
        user.setRole(new Role());

        AuthenticatedUser authenticatedUser = userService.refreshSession(user);

        assertNotNull(authenticatedUser);
    }

    @Test
    void shouldNotRegisterCustomer_WhenUserAlreadyExists() {
        RegisterCredentials credentials = new RegisterCredentials();
        credentials.setEmail(email);
        User oldUser = new User();

        when(userService.readOneFromEmail(email)).thenReturn(oldUser);

        assertThrows(ConflictingStateException.class, () -> userService.registerCustomer(credentials));
    }

    @Test
    void shouldRegisterCustomer_WhenGoodCredentials() {
        RegisterCredentials credentials = new RegisterCredentials();
        credentials.setEmail(email);
        credentials.setTitle(title);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        credentials.setAddress(address);
        credentials.setPassword(password);
        credentials.setPhoneNumber(phoneNumber);

        Role role = new Role();
        role.setRole("customer");

        User user = new User();
        user.setRole(role);
        user.setTitle(title);
        user.setEmail(email);
        user.setAddress(address);
        user.setLastName(lastName);
        user.setFirstName(firstName);
        user.setPhoneNumber(phoneNumber);
        user.setPassword(hashedPassword);
        user.setInscriptionDate(new Date());

        when(userRepository.findByEmail(email)).thenReturn(null);
        when(roleRepository.findByRole("customer")).thenReturn(role);
        when(userRepository.save(any(User.class))).thenReturn(user);

        userService.registerCustomer(credentials);

        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    void shouldRegisterManager_WhenGoodCredentials() {
        RegisterCredentials credentials = new RegisterCredentials();
        credentials.setEmail(email);
        credentials.setTitle(title);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        credentials.setAddress(address);
        credentials.setPassword(password);
        credentials.setPhoneNumber(phoneNumber);

        Role role = new Role();
        role.setRole("manager");

        User user = new User();
        user.setRole(role);
        user.setTitle(title);
        user.setEmail(email);
        user.setAddress(address);
        user.setLastName(lastName);
        user.setFirstName(firstName);
        user.setPhoneNumber(phoneNumber);
        user.setPassword(hashedPassword);
        user.setInscriptionDate(new Date());

        Manager creatorManager = new Manager();
        User creatorUser = new User();
        creatorManager.setId(99L);
        creatorUser.setId(99L);

        when(userRepository.findByEmail(email)).thenReturn(null);
        when(roleRepository.findByRole("manager")).thenReturn(role);
        when(userRepository.save(any(User.class))).thenReturn(user);
        when(managerRepository.findManagerById(creatorUser.getId())).thenReturn(creatorManager);

        userService.registerManager(credentials, creatorUser);

        verify(userRepository, times(1)).save(any(User.class));
        verify(managerRepository, times(1)).save(any(Manager.class));
    }

    @Test
    void shouldRegisterProducer_WhenGoodCredentials() {
        ProducerRegisterCredentials credentials = new ProducerRegisterCredentials();
        credentials.setEmail(email);
        credentials.setTitle(title);
        credentials.setLastName(lastName);
        credentials.setFirstName(firstName);
        credentials.setAddress(address);
        credentials.setPassword(password);
        credentials.setPhoneNumber(phoneNumber);
        credentials.setCompanyName("Comany name ");

        Role role = new Role();
        role.setRole("producer");

        User user = new User();
        user.setRole(role);
        user.setTitle(title);
        user.setEmail(email);
        user.setAddress(address);
        user.setLastName(lastName);
        user.setFirstName(firstName);
        user.setPhoneNumber(phoneNumber);
        user.setPassword(hashedPassword);
        user.setInscriptionDate(new Date());


        when(userRepository.findByEmail(email)).thenReturn(null);
        when(roleRepository.findByRole("producer")).thenReturn(role);
        when(userRepository.save(any(User.class))).thenReturn(user);

        userService.registerProducer(credentials);

        verify(userRepository, times(1)).save(any(User.class));
        verify(producerRepository, times(1)).save(any(Producer.class));
    }

    @Test
    void shouldNotVerifyToken_WhenTokenInvalid() {
        String badToken = "bad-token";
        assertNull(userService.verifyJwtToken(badToken));
    }

    @Test
    void shouldNotChangePassword_WhenWrongPassword() {
        String badPassword = "bad-password";
        PasswordChangeDto details = new PasswordChangeDto();
        details.setCurrentPassword(badPassword);
        User user = new User();
        user.setPassword(hashedPassword);

        when(passwordEncoder.matches(badPassword, hashedPassword)).thenReturn(false);

        assertThrows(IncorrectPasswordException.class, () -> userService.changePassword(details, user));
    }

    @Test
    void shouldChangePassword_WhenGoodPassword() {
        PasswordChangeDto details = new PasswordChangeDto();
        details.setCurrentPassword(password);
        String newPassword = "newPassword";
        details.setNewPassword(newPassword);
        User user = new User();
        user.setPassword(hashedPassword);

        String newHashedPassword = "newHashedPassword";

        when(passwordEncoder.matches(password, hashedPassword)).thenReturn(true);
        when(passwordEncoder.encode(newPassword)).thenReturn(newHashedPassword);

        userService.changePassword(details, user);

        assertEquals(user.getPassword(), newHashedPassword);

        verify(passwordEncoder, times(1)).encode(any(String.class));
        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    void shouldResturnProfileData() {
        User user = new User();
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setPhoneNumber(phoneNumber);
        user.setEmail(email);
        user.setAddress(address);

        ProfileDto profileData = userService.getProfileData(user);

        assertEquals(profileData.getAddress(), user.getAddress());
        assertEquals(profileData.getEmail(), user.getEmail());
        assertEquals(profileData.getFirstName(), user.getFirstName());
        assertEquals(profileData.getLastName(), user.getLastName());
        assertEquals(profileData.getAddress(), user.getAddress());
    }
}
