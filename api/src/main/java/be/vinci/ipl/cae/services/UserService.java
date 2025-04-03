package be.vinci.ipl.cae.services;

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
import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import java.util.Date;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

/**
 * User service.
 */
@Service
public class UserService {

  private static final String jwtSecret = "ilovemypizza!";
  private static final long lifetimeJwt = 24 * 60 * 60 * 1000; // 24 hours

  private static final Algorithm algorithm = Algorithm.HMAC256(jwtSecret);

  private final BCryptPasswordEncoder passwordEncoder;
  private final UserRepository userRepository;
  private final RoleRepository roleRepository;
  private final ProducerRepository producerRepository;
  private final ManagerRepository managerRepository;

  /**
   * Constructor.
   *
   * @param passwordEncoder the password encoder
   * @param userRepository  the user repository
   */
  public UserService(
      BCryptPasswordEncoder passwordEncoder,
      UserRepository userRepository,
      RoleRepository roleRepository,
      ProducerRepository producerRepository,
      ManagerRepository managerRepository) {
    this.passwordEncoder = passwordEncoder;
    this.userRepository = userRepository;
    this.roleRepository = roleRepository;
    this.producerRepository = producerRepository;
    this.managerRepository = managerRepository;
  }

  /**
   * Create a JWT token.
   *
   * @param email the username to be included in the claim
   * @param role is the role of the user to be included in the claim
   *
   * @return the JWT token
   */
  public String createJwtToken(String email, Role role) {
    return JWT.create()
            .withIssuer("auth0")
            .withClaim("email", email)
            .withIssuedAt(new Date())
            .withExpiresAt(new Date(System.currentTimeMillis() + lifetimeJwt))
            .sign(algorithm);
  }

  /**
   * Verify a JWT token.
   *
   * @param token the token to verify
   * @return the username if the token is valid, null otherwise
   */
  public String verifyJwtToken(String token) {
    try {
      return JWT.require(algorithm).build().verify(token).getClaim("email").asString();
    } catch (Exception e) {
      return null;
    }
  }

  /**
   * Login a user.
   *
   * @param email the username
   * @param password the password
   * @return the authenticated user if the login is successful, null otherwise
   */
  public AuthenticatedUser login(String email, String password) {
    User user = userRepository.findByEmail(email);
    if (user == null || !passwordEncoder.matches(password, user.getPassword())) {
      return null;
    }
    String firstname = user.getFirstName();
    String lastname = user.getLastName();
    String token = createJwtToken(email, user.getRole());
    String address = user.getAddress();
    String phoneNumber = user.getPhoneNumber();
    AuthenticatedUser authenticatedUser = new AuthenticatedUser();
    authenticatedUser.setFirstName(firstname);
    authenticatedUser.setLastName(lastname);
    authenticatedUser.setAddress(address);
    authenticatedUser.setPhoneNumber(phoneNumber);
    authenticatedUser.setEmail(email);
    authenticatedUser.setToken(token);
    authenticatedUser.setRole(user.getRole().getRole());

    return authenticatedUser;
  }

  /**
   * Register a new customer.
   *
   * @param credentials register credentials.
   * @return true if registration is successful, false otherwise
   */
  public boolean registerCustomer(RegisterCredentials credentials) {
    try {
      User user = userRepository.findByEmail(credentials.getEmail());
      if (user != null) {
        return false;
      }
      regiserNewUser(credentials, "customer");

      return true;
    } catch (Exception e) {
      throw new RuntimeException("Erreur lors de l'inscription", e);
    }
  }

  /**
   * Register a new producer.
   *
   * @param credentials are the register credentials of the user.
   * @return true if registration is successful, false otherwise
   */
  public boolean registerProducer(ProducerRegisterCredentials credentials) {
    try {
      User user = userRepository.findByEmail(credentials.getEmail());
      if (user != null) {
        return false;
      }
      User newUser = regiserNewUser(credentials, "producer");
      Producer producer = new Producer();
      producer.setUser(newUser);
      producer.setCompany(credentials.getCompanyName());
      producerRepository.save(producer);
      return true;
    } catch (Exception e) {
      throw new RuntimeException("Erreur lors de l'inscription", e);
    }
  }


  /**
   * Register a new manager.
   *
   * @param credentials are the register credentials of the user.
   */
  public void registerManager(ManagerRegisterCredentials credentials) {
    try {
      User user = userRepository.findByEmail(credentials.getEmail());
      if (user != null) {
        throw new ResponseStatusException(
            HttpStatus.CONFLICT,
            "Compte avec cet addresse mail existe déjà"
        );
      }
      User newUser = regiserNewUser(credentials, "manager");
      Manager manager = new Manager();
      manager.setUser(newUser);
      // Get the manager creator
      Manager creator = managerRepository.findManagerById(credentials.getRequesterId());
      if (creator == null) {
        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Accès refusé.");
      }
      manager.setCreatedBy(creator);
      managerRepository.save(manager);
    } catch (Exception e) {
      throw new RuntimeException("Erreur lors de l'inscription", e);
    }
  }

  /**
   * Get profile details of user.
   *
   * @param userId id of user
   * @return AuthenticatedUser object
   */
  public AuthenticatedUser getProfile(Long userId) {
    AuthenticatedUser authenticatedUser = new AuthenticatedUser();

    User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

    authenticatedUser.setFirstName(user.getFirstName());
    authenticatedUser.setLastName(user.getLastName());
    authenticatedUser.setAddress(user.getAddress());
    authenticatedUser.setPhoneNumber(user.getPhoneNumber());
    String newToken = createJwtToken(user.getEmail(), user.getRole());
    authenticatedUser.setToken(newToken);
    authenticatedUser.setEmail(user.getEmail());
    authenticatedUser.setRole(user.getRole().getRole());

    return authenticatedUser;
  }

  public AuthenticatedUser updateToken(Long userId) {
    AuthenticatedUser authenticatedUser = new AuthenticatedUser();

    User user = userRepository.findById(userId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

    authenticatedUser.setFirstName(user.getFirstName());
    authenticatedUser.setLastName(user.getLastName());
    authenticatedUser.setAddress(user.getAddress());
    authenticatedUser.setPhoneNumber(user.getPhoneNumber());
    String newToken = createJwtToken(user.getEmail(), user.getRole());
    authenticatedUser.setToken(newToken);
    authenticatedUser.setEmail(user.getEmail());
    authenticatedUser.setRole(user.getRole().getRole());

    return authenticatedUser;
  }

  /**
   * Read a user from its username.
   *
   * @param email the username
   * @return the user if it exists, null otherwise
   */
  public User readOneFromEmail(String email) {
    return userRepository.findByEmail(email);
  }

  /**
   * Create a new user.
   *
   * @param title           is the title of the client
   * @param firstName       the first name
   * @param lastName        the last name
   * @param password        the password
   * @param address         the address
   * @param phoneNumber     the phone number
   * @param inscriptionDate the inscription date
   * @param email           the email
   * @param role            the role
   */
  public User createOne(
      String title,
      String firstName,
      String lastName,
      String password,
      String address,
      String phoneNumber,
      Date inscriptionDate,
      String email,
      Role role) {
    String hashedPassword = passwordEncoder.encode(password);

    User user = new User();
    user.setTitle(title);
    user.setFirstName(firstName);
    user.setLastName(lastName);
    user.setPassword(hashedPassword);
    user.setAddress(address);
    user.setPhoneNumber(phoneNumber);
    user.setInscriptionDate(inscriptionDate);
    user.setEmail(email);
    user.setRole(role);

    return userRepository.save(user);
  }

  private User regiserNewUser(RegisterCredentials credentials, String role) {
    Role r = roleRepository.findByRole(role);
    Date inscriptionDate = new Date();
    return createOne(
    credentials.getTitle(),
    credentials.getFirstName(),
    credentials.getLastName(),
    credentials.getPassword(),
    credentials.getAddress(),
    credentials.getPhoneNumber(),
    inscriptionDate,
    credentials.getEmail(),
    r);
  }

  /**
   * Change the password of an existing user.
   *
   * @param email the email of the user whose password needs to be changed
   * @param currentPassword the current password of the user
   * @param newPassword the new password to be set
   * @return true if the password was successfully changed
   * @throws RuntimeException if the user is not found, the current password is incorrect,
   *         or the new password does not meet the required security criteria
   */

  public boolean changePassword(String email, String currentPassword, String newPassword) {
    User user = userRepository.findByEmail(email);
    if (user == null) {
      throw new RuntimeException("Utilisateur non trouvé");
    }

    System.out.println(currentPassword);
    if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
      throw new RuntimeException("Ancien mot de passe incorrect");
    }

    if (newPassword.length() < 8) {
      throw new RuntimeException("Le mot de passe doit contenir au moins 8 caractères");
    }

    user.setPassword(passwordEncoder.encode(newPassword));
    userRepository.save(user);
    return true;
  }



}
