package be.vinci.ipl.cae.services;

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
   * Service method to login a user.
   *
   * @param credentials login credentials
   * @return an authenticated user object
   */
  public AuthenticatedUser login(LoginCredentials credentials) {
    User user = readOneFromEmail(credentials.getEmail());
    if (user == null) {
      throw new ResponseStatusException(
          HttpStatus.NOT_FOUND,
          "Aucun utilisateur trouvé avec cette adresse e-mail."
      );
    }

    boolean isCorrectPassword = checkPassword(
        credentials.getPassword(),
        user.getPassword()
    );

    if (!isCorrectPassword) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Mot de passe incorect.");
    }
    String token = createJwtToken(user.getEmail());

    return buildAuthenticatedUser(user, token);
  }

  /**
   * Register a new manager, creates a new user and manager.
   *
   * @param credentials credentials of the manager
   * @param requester user author of the request
   */
  public void registerManager(RegisterCredentials credentials, User requester) {
    checkIfUserExists(credentials.getEmail());
    Manager creator = managerRepository.findManagerById(requester.getId());
    if (creator == null) {
      throw new ResponseStatusException(
          //TODO CHANGE FOR ITERATION 3
          HttpStatus.NOT_FOUND,
          "Le gestionnaire créateur n'existe pas"
      );
    }
    User newUser = registerNewUser(credentials, "manager");
    createOneManager(newUser, creator);
  }

  /**
   * Register a new producer.
   *
   * @param credentials credentials
   */
  public void registerProducer(ProducerRegisterCredentials credentials) {
    checkIfUserExists(credentials.getEmail());
    User newUser = registerNewUser(credentials, "producer");
    if (newUser == null) {
      throw new ResponseStatusException(
          HttpStatus.INTERNAL_SERVER_ERROR,
          "Le nouvel utilisateur n'a pas pu être crée"
      );
    }
    createOneProducer(newUser, credentials.getCompanyName());
    //TODO CHECK IF EXCEPTION NEEDED
  }

  /**
   * Register a new customer.
   *
   * @param credentials registration details
   */
  public void registerCustomer(RegisterCredentials credentials) {
    checkIfUserExists(credentials.getEmail());
    User newUser = registerNewUser(credentials, "customer");
    if (newUser == null) {
      throw new ResponseStatusException(
          HttpStatus.INTERNAL_SERVER_ERROR,
          "Le nouvel utilisateur n'a pas pu être crée"
      );
    }
  }

  private void checkIfUserExists(String email) {
    User user = readOneFromEmail(email);
    if (user != null) {
      throw new ResponseStatusException(
          //TODO CHANGE FOR ITERATION 3
          HttpStatus.CONFLICT,
          "Cette adresse email est déjà utilisée"
      );
    }
  }

  /**
   * Create a JWT token.
   *
   * @param email the username to be included in the claim
   *
   * @return the JWT token
   */
  private String createJwtToken(String email) {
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
   * Checks if the password match.
   *
   * @param rawPassword the raw password
   * @param hashedPassword the hashed password
   * @return true if the passwords match, false otherwise
   */
  private boolean checkPassword(String rawPassword, String hashedPassword) {
    return passwordEncoder.matches(rawPassword, hashedPassword);
  }

  /**
   * Create the authenticated user DTO.
   *
   * @param user the user to be included in the DTO
   * @param token the token to be added in the DTO
   * @return the authenticated user object
   */
  private AuthenticatedUser buildAuthenticatedUser(User user, String token) {
    AuthenticatedUser authenticatedUser = new AuthenticatedUser();
    authenticatedUser.setToken(token);
    authenticatedUser.setRole(user.getRole().getRole());
    authenticatedUser.setFirstName(user.getFirstName());
    return authenticatedUser;
  }

  /**
   * Create a new manager.
   *
   * @param user the user
   * @param createdBy is the manager who created this manager
   * @return the newly created manager
   */
  private Manager createOneManager(User user, Manager createdBy) {
    Manager manager = new Manager();
    manager.setUser(user);
    manager.setCreatedBy(createdBy);
    return managerRepository.save(manager);
  }

  /**
   * Create a new producer.
   *
   * @param user the user
   * @param companyName the company name field
   * @return the newly created producer
   */
  private Producer createOneProducer(User user, String companyName) {
    Producer producer = new Producer();
    producer.setUser(user);
    producer.setCompany(companyName);
    return producerRepository.save(producer);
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
   * Builds and returns the profile data of the given user.
   *
   * @param user The user whose profile information is to be retrieved
   * @return A ProfileDto containing the user's public profile data
   */
  public ProfileDto getProfileData(User user) {
    ProfileDto profile = new ProfileDto();
    profile.setFirstName(user.getFirstName());
    profile.setLastName(user.getLastName());
    profile.setPhoneNumber(user.getPhoneNumber());
    profile.setEmail(user.getEmail());
    profile.setAddress(user.getAddress());
    return profile;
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

  /**
   * Create a new user.
   *
   * @param credentials credentials of the user
   * @param role role of the user
   * @return the newly created user
   */
  private User registerNewUser(RegisterCredentials credentials, String role) {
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
   * Renews the session for the given user by generating a new JWT token.
   *
   * @param requester The authenticated user requesting a session refresh
   * @return An AuthenticatedUser object containing user info and the new JWT token
   */
  public AuthenticatedUser refreshSession(User requester) {

    String token = createJwtToken(requester.getEmail());

    return buildAuthenticatedUser(requester, token);
  }

  /**
   * Changes the password of the given user after verifying the current password.
   *
   * @param request   DTO containing the current and new passwords
   * @param requester The user requesting the password change
   */

  public void changePassword(PasswordChangeDto request, User requester) {
    boolean isCorrectPassword = checkPassword(
        request.getCurrentPassword(),
        requester.getPassword()
    );
    if (!isCorrectPassword) {
      throw new ResponseStatusException(
          //TODO CHANEG FOR ITERATION 3
          HttpStatus.UNAUTHORIZED,
          "Mot de passe incorrect."
      );
    }
    requester.setPassword(passwordEncoder.encode(request.getNewPassword()));
    userRepository.save(requester);
  }
}
