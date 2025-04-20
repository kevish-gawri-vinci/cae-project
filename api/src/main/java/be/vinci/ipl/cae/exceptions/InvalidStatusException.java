package be.vinci.ipl.cae.exceptions;

/**
 * InvalidStatusException to handle resource not found exceptions.
 */
public class InvalidStatusException extends RuntimeException {
  /**
   * Constructor for InvalidStatusException.
   */
  public InvalidStatusException() {
    super();
  }

  /**
   * Constructor for InvalidStatusException.
   *
   * @param message the message.
   */
  public InvalidStatusException(String message) {
    super(message);
  }
}
