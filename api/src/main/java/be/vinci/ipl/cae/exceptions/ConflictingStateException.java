package be.vinci.ipl.cae.exceptions;

/**
 * ConflictingStateException to handle resource not found exceptions.
 */
public class ConflictingStateException extends RuntimeException {
  /**
   * Constructor for ConflictingStateException.
   */
  public ConflictingStateException() {
    super();
  }

  /**
   * Constructor for ConflictingStateException.
   *
   * @param message the message.
   */
  public ConflictingStateException(String message) {
    super(message);
  }
}
