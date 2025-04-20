package be.vinci.ipl.cae.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.server.ResponseStatusException;

/**
 * GlobalExceptionHandler to handle exceptions globally.
 */
@ControllerAdvice
public class GlobalExceptionHandler {

  /**
   * Handle ResourceNotFoundException.
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(ResourceNotFoundException.class)
  public ResponseEntity<?> handleResourceNotFoundException(ResourceNotFoundException ex,
                                                           WebRequest request) {
    return buildError(ex, HttpStatus.NOT_FOUND, request);
  }

  /**
   * Handle InvalidStatusException.
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(InvalidStatusException.class)
  public ResponseEntity<?> handleInvalidStatusException(InvalidStatusException ex,
                                                           WebRequest request) {
    return buildError(ex, HttpStatus.CONFLICT, request);
  }

  /**
   * Handle UnauthorizedActionException.
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(UnauthorizedActionException.class)
  public ResponseEntity<?> handleUnauthorizedActionException(UnauthorizedActionException ex,
                                                        WebRequest request) {
    return buildError(ex, HttpStatus.FORBIDDEN, request);
  }

  /**
   * Handle IncorrectPasswordException.
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(IncorrectPasswordException.class)
  public ResponseEntity<?> handleIncorrectPasswordException(IncorrectPasswordException ex,
                                                             WebRequest request) {
    return buildError(ex, HttpStatus.UNAUTHORIZED, request);
  }

  /**
   * Handle UnauthorizedActionException.
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(ConflictingStateException.class)
  public ResponseEntity<?> handleConflictingStateException(ConflictingStateException ex,
                                                             WebRequest request) {
    return buildError(ex, HttpStatus.CONFLICT, request);
  }

  private ResponseEntity<?> buildError(RuntimeException ex, HttpStatus status,WebRequest request) {
    if (ex.getMessage() == null) {
      return new ResponseEntity<>(status);
    }
    ErrorDetails errorDetails = new ErrorDetails(status.value(), ex.getMessage(),
        request.getDescription(false));

    return new ResponseEntity<>(errorDetails, status);
  }


  /**
   * Handle ResponseStatusException.
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(ResponseStatusException.class)
  public ResponseEntity<?> handleResponseStatusException(ResponseStatusException ex,
                                                         WebRequest request) {

    if (ex.getReason() == null) {
      return new ResponseEntity<>(ex.getStatusCode());
    }

    ErrorDetails errorDetails = new ErrorDetails(ex.getStatusCode().value(), ex.getReason(),
        request.getDescription(false));
    return new ResponseEntity<>(errorDetails, ex.getStatusCode());
  }

  /**
   * Handle all other exceptions.
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(Exception.class)
  public ResponseEntity<?> handleGlobalException(Exception ex, WebRequest request) {
    ErrorDetails errorDetails = new ErrorDetails(HttpStatus.INTERNAL_SERVER_ERROR.value(),
        ex.getMessage(), request.getDescription(false));
    return new ResponseEntity<>(errorDetails, HttpStatus.INTERNAL_SERVER_ERROR);
  }

  /**
   * Handle every exception thrown by jakarta validators (@NotBlank, @NotNull, ...).
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<?> handleValidationExceptions(MethodArgumentNotValidException ex, WebRequest request) {

    ErrorDetails errorDetails = new ErrorDetails(
        HttpStatus.BAD_REQUEST.value(),
        ex.getBindingResult().getAllErrors().getFirst().getDefaultMessage(),
        request.getDescription(false)
    );

    return new ResponseEntity<>(errorDetails, HttpStatus.BAD_REQUEST);
  }

}
