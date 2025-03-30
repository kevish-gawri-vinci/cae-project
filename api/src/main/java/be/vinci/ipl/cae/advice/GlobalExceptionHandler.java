package be.vinci.ipl.cae.advice;

import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

/**
 * Global exception handler.
 * Every ResponseStatusException will go through this class.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

  /**
   * Handles the exception.
   *
   * @param ex the ResponseStatusException.
   * @return a map with status, error and message.
   */
  @ExceptionHandler(ResponseStatusException.class)
  @ResponseStatus(HttpStatus.BAD_REQUEST)
  public Map<String, String> handleResponseStatusException(ResponseStatusException ex) {
    return Map.of(
        "status", String.valueOf(HttpStatus.BAD_REQUEST.value()),
        "error", "Bad Request",
        "message", ex.getReason() // ✅ Extracts your custom message
    );
  }
}