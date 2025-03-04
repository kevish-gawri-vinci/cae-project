package be.vinci.ipl.cae;


import be.vinci.ipl.cae.services.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

/**
 * Main class of the application.
 */
@SpringBootApplication
public class Application {

  /**
   * Main method of the application.
   *
   * @param args the arguments
   */
  public static void main(String[] args) {
    SpringApplication.run(Application.class, args);
  }

  @Bean
  public CommandLineRunner demo(UserService userService) {
    return (args )-> {
      System.out.println("creating user");
      userService.register("admin", "admin");
      userService.register("user", "user");
      userService.register("client1", "client");
      userService.register("client2", "client");
      userService.register("client3", "client");
    };
  }
}
