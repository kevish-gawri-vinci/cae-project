package be.vinci.ipl.cae.advice;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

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