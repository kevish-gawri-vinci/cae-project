package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.BatchResponse;
import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.services.BatchService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/**
 * AuthController to handle user authentication.
 */
@RestController
@RequestMapping("/batches")
public class BatchController {

  private final BatchService batchService;

  public BatchController(BatchService batchService) {
    this.batchService = batchService;
  }

  /**
   * Creates a new batch.
   *
   * @role Producer
   * @return an empty response 200
   */
  @PostMapping("/new")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public String createNewBatch() {
    return "New batch created!";
  }

  /**
   * Gets all the past batches of a producer.
   *
   * @role Producer
   * @return a list of past batches
   */
  @GetMapping("/past")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public List<BatchResponse> getPastBatches(HttpServletRequest request) {
    System.out.println("Dans le controleur de batch past");
    Long producerId = (Long) request.getAttribute("requesterId");
    return batchService.getPastReservations(producerId);
  }

  /**
   * Gets all the active batches of a producer.
   *
   * @role Producer
   * @return a list of active batches
   */
  @GetMapping("/active")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public List<BatchResponse> getActiveBatches(HttpServletRequest request) {
    Long producerId = (Long) request.getAttribute("requesterId");
    return batchService.getActiveReservations(producerId);
  }
}
