package be.vinci.ipl.cae.exceptions;

/**
 * IncorrectPasswordException to handle resource not found exceptions.
 */
public class IncorrectPasswordException extends RuntimeException {

  /**
   * Constructor for IncorrectPasswordException.
   */
  public IncorrectPasswordException() {
    super();
  }

  /**
   * Constructor for IncorrectPasswordException with message.
   *
   * @param message the message.
   */
  public IncorrectPasswordException(String message) {
    super(message);
  }
}
