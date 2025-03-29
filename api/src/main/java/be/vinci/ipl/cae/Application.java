package be.vinci.ipl.cae;

import be.vinci.ipl.cae.models.entities.Manager;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.repositories.RoleRepository;
import be.vinci.ipl.cae.services.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

/**
 * Main class of the application.
 */
@SuppressWarnings("PMD.UseUtilityClass")
@SpringBootApplication
public class Application {

  private RoleRepository roleRepository;

  /**
   * Main method of the application.
   *
   * @param args the arguments
   */
  public static void main(String[] args) {
    SpringApplication.run(Application.class, args);
  }

  /**
   * Creates a command-line runner bean.
   * This method is executed at application startup.
   *
   * @param userService the user service used in the application
   * @return a CommandLineRunner instance
   */
  @Bean
  public CommandLineRunner demo(UserService userService) {
    return (args) -> {
    };     
  }

}
