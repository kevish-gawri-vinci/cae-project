package be.vinci.ipl.cae.exceptions;

import jakarta.persistence.OptimisticLockException;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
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

  private Logger logger = LoggerFactory.getLogger("GlobalExceptionHandler");

  /**
   * Handle ResourceNotFoundException.
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(ResourceNotFoundException.class)
  public ResponseEntity<?> handleResourceNotFoundException(ResourceNotFoundException ex,
                                                           WebRequest request,
                                                           HttpServletRequest httpRequest) {
    HttpStatus status = HttpStatus.NOT_FOUND;
    ErrorDetails errorDetailsClient = buildError(ex, status, request,
        httpRequest, false);
    ErrorDetails errorDetailsLog = buildError(ex, status, request,
        httpRequest, true);

    logger.info("Ressource not found: {}", errorDetailsLog);

    if (ex.getMessage() == null) {
      return new ResponseEntity<>(status);
    }

    return new ResponseEntity<>(errorDetailsClient, status);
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
                                                        WebRequest request,
                                                        HttpServletRequest httpRequest) {
    HttpStatus status = HttpStatus.CONFLICT;
    ErrorDetails errorDetailsClient = buildError(ex, status, request,
        httpRequest, false);
    ErrorDetails errorDetailsLog = buildError(ex, status, request,
        httpRequest, true);

    logger.info("Resource with wrong status: {}", errorDetailsLog);

    if (ex.getMessage() == null) {
      return new ResponseEntity<>(status);
    }

    return new ResponseEntity<>(errorDetailsClient, status);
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
                                                             WebRequest request,
                                                             HttpServletRequest httpRequest) {
    HttpStatus status = HttpStatus.FORBIDDEN;
    ErrorDetails errorDetailsClient = buildError(ex, status, request,
        httpRequest, false);
    ErrorDetails errorDetailsLog = buildError(ex, status, request,
        httpRequest, true);

    logger.info("Unauthorized access to resource: {}", errorDetailsLog);

    if (ex.getMessage() == null) {
      return new ResponseEntity<>(status);
    }

    return new ResponseEntity<>(errorDetailsClient, status);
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
                                                             WebRequest request,
                                                            HttpServletRequest httpRequest) {
    HttpStatus status = HttpStatus.UNAUTHORIZED;
    ErrorDetails errorDetailsClient = buildError(ex, status, request,
        httpRequest, false);
    ErrorDetails errorDetailsLog = buildError(ex, status, request,
        httpRequest, true);

    logger.info("Incorrect password: {}", errorDetailsLog);

    if (ex.getMessage() == null) {
      return new ResponseEntity<>(status);
    }

    return new ResponseEntity<>(errorDetailsClient, status);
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
                                                           WebRequest request,
                                                           HttpServletRequest httpRequest) {
    HttpStatus status = HttpStatus.CONFLICT;
    ErrorDetails errorDetailsLog = buildError(ex, status, request,
        httpRequest, true);
    ErrorDetails errorDetailsClient = buildError(ex, status, request,
        httpRequest, false);


    logger.info("Conflicting states between request and resource: {}", errorDetailsLog);

    if (ex.getMessage() == null) {
      return new ResponseEntity<>(status);
    }

    return new ResponseEntity<>(errorDetailsClient, status);
  }

  private ErrorDetails buildError(RuntimeException ex, HttpStatus status, WebRequest request,
                                       HttpServletRequest httpRequest, boolean forLog) {
    String description =
        forLog ? "httpMethod=" + httpRequest.getMethod() + ";" + request.getDescription(true)
            : request.getDescription(false);

    return new ErrorDetails(status.value(),
        ex.getClass().getName() + " : " + ex.getMessage() + ". Cause: " + ex.getCause(),
        description);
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
        ex.getClass().getName() + " : " + ex.getMessage() + "\nCause: " + ex.getCause(),
        request.getDescription(false));
    return new ResponseEntity<>(errorDetails, HttpStatus.INTERNAL_SERVER_ERROR);
  }

  /**
   * Handle AccessDeniedException.
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(AccessDeniedException.class)
  public ResponseEntity<?> handleAccessDeniedException(AccessDeniedException ex, WebRequest request,
                                                       HttpServletRequest httpRequest) {
    if (request.getHeader("Authorization") == null) {
      ErrorDetails errorDetails = buildError(ex, HttpStatus.UNAUTHORIZED, request,
          httpRequest, true);
      logger.info("Unauthorized access: {}", errorDetails);
      return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
    }

    ErrorDetails errorDetailsClient = buildError(ex, HttpStatus.FORBIDDEN, request,
        httpRequest, false);
    ErrorDetails errorDetailsLog = buildError(ex, HttpStatus.FORBIDDEN, request,
        httpRequest, true);

    logger.info("Forbidden access: {}", errorDetailsLog);
    return new ResponseEntity<>(errorDetailsClient, HttpStatus.FORBIDDEN);
  }

  /**
   * Handle AccessDeniedException.
   *
   * @param ex      the exception.
   * @return the response entity.
   */
  @ExceptionHandler(OptimisticLockException.class)
  public ResponseEntity<String> handleOptimisticLockException(OptimisticLockException ex) {
    return ResponseEntity.status(HttpStatus.CONFLICT).body("Conflit de version détecté");
  }


  /**
   * Handle every exception thrown by jakarta validators (@NotBlank, @NotNull, ...).
   *
   * @param ex      the exception.
   * @param request the request.
   * @return the response entity.
   */
  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<?> handleValidationExceptions(
      MethodArgumentNotValidException ex, WebRequest request) {

    ErrorDetails errorDetails = new ErrorDetails(
        HttpStatus.BAD_REQUEST.value(),
        ex.getBindingResult().getAllErrors().get(0).getDefaultMessage(),
        request.getDescription(false)
    );

    return new ResponseEntity<>(errorDetails, HttpStatus.BAD_REQUEST);
  }

}
