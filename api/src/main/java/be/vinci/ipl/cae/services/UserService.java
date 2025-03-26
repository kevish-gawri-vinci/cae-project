package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.models.dtos.AuthenticatedUser;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.models.enums.Role;
import be.vinci.ipl.cae.repositories.UserRepository;
import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import com.auth0.jwt.interfaces.DecodedJWT;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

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

  /**
   * Constructor.
   *
   * @param passwordEncoder the password encoder
   * @param userRepository  the user repository
   */
  public UserService(BCryptPasswordEncoder passwordEncoder, UserRepository userRepository) {
    this.passwordEncoder = passwordEncoder;
    this.userRepository = userRepository;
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
            .withClaim("role", role.getRole())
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
  public Map<String, String> verifyJwtToken(String token) {
    try {
      DecodedJWT jwt = JWT.require(algorithm).build().verify(token);
      Map<String, String> userInfo = new HashMap<>();
      userInfo.put("email", jwt.getClaim("email").asString());
      userInfo.put("role", jwt.getClaim("role").asString());
      return userInfo;
    } catch (Exception e) {
      return new HashMap<>();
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

    return authenticatedUser;
  }

  /**
   * Register a new user.
   *
   * @param title is the title of the client
   * @param firstName the first name
   * @param lastName the last name
   * @param password the password
   * @param address the address
   * @param phoneNumber the phone number
   * @param inscriptionDate the inscription date
   * @param email the email
   * @return true if registration is successful, false otherwise
   */
  public boolean register(
      String title,
      String firstName,
      String lastName,
      String password,
      String address,
      String phoneNumber,
      Date inscriptionDate,
      String email) {
    try {
      User user = userRepository.findByEmail(email);
      if (user != null) {
        return false;
      }

      createOne(title, firstName, lastName, password, address, phoneNumber, inscriptionDate, email, Role.CUSTOMER);

      return true;
    } catch (Exception e) {
      throw new RuntimeException("Erreur lors de l'inscription", e);
    }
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
  public void createOne(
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

    userRepository.save(user);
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

    if (newPassword.length() < 6) {
      throw new RuntimeException("Le mot de passe doit contenir au moins 6 caractères");
    }

    user.setPassword(passwordEncoder.encode(newPassword));
    userRepository.save(user);
    return true;
  }



}
