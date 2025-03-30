package be.vinci.ipl.cae;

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
   * @return a CommandLineRunner instance
   */
  @Bean
  public CommandLineRunner demo() {
    return (args) -> {
    };     
  }

}
