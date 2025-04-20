package be.vinci.ipl.cae.exceptions;

/**
 * UnauthorizedActionException to handle resource not found exceptions.
 */
public class UnauthorizedActionException extends RuntimeException {
  /**
   * Constructor for UnauthorizedActionException.
   */
  public UnauthorizedActionException() {
    super();
  }

  /**
   * Constructor for UnauthorizedActionException.
   *
   * @param message the message.
   */
  public UnauthorizedActionException(String message) {
    super(message);
  }
}
