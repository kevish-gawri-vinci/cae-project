package be.vinci.ipl.cae.controllers;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * AuthController to handle user authentication.
 */
@RestController
@RequestMapping("/batches")
public class BatchController {

  /**
   * Approves the batch of id.
   *
   * @role Manager
   * @param id is the id of the batch
   * @return an emppty response if 200
   */
  @PostMapping("/approve/{id}")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public String approveById(@PathVariable int id) {
    return "Batch of " + id + " has been accepted";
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
  public String getPastBatches() {
    return "GET Past Batches";
  }

  /**
   * Gets all the active batches of a producer.
   *
   * @role Producer
   * @return a list of active batches
   */
  @GetMapping("/active")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public String getActiveBatches() {
    return "GET Active Batches";
  }
}
