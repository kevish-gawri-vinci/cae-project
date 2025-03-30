package be.vinci.ipl.cae.advice;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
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
//  @ExceptionHandler(ResponseStatusException.class)
//  @ResponseStatus
//  public Map<String, String> handleResponseStatusException(ResponseStatusException ex) {
//    return Map.of(
//        "status", String.valueOf(ex.getStatusCode()),
//        "error", ex.getMessage(),
//        "message", ex.getReason() // ✅ Extracts your custom message
//    );
//  }
  /**
   * Handles validation exceptions (e.g., @NotBlank, @Min, etc.).
   */
  @ExceptionHandler(MethodArgumentNotValidException.class)
  @ResponseStatus(HttpStatus.BAD_REQUEST)
  public List<String> handleValidationExceptions(MethodArgumentNotValidException ex) {
    return ex.getBindingResult().getFieldErrors().stream()
        .map(FieldError::getDefaultMessage) // ✅ Extract only the message
        .toList(); // ✅ Convert to a List
  }

  /**
   * Handles ResponseStatusException (400, 404, 409, etc.).
   */
  @ExceptionHandler(ResponseStatusException.class)
  public ResponseEntity<Map<String, String>> handleResponseStatusException(ResponseStatusException ex) {
    Map<String, String> errorResponse = Map.of(
        "status", String.valueOf(ex.getStatusCode().value()),
        "error", ex.getStatusCode().toString(),
        "message", ex.getReason() != null ? ex.getReason() : "Unexpected error"
    );
    return new ResponseEntity<>(errorResponse, ex.getStatusCode());
  }
}