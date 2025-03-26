package be.vinci.ipl.cae.controllers;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.parameters.P;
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
  @PostMapping("/approve/{id}")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public String approveById(@PathVariable int id) {
    return "Batch of " + id + " has been accepted";
  }

  @PostMapping("/new")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public String createNewBatch () {
    return "New batch created!";
  }

  @GetMapping("/past")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public String getPastBatches () {
    return "GET Past Batches";
  }

  @GetMapping("/active")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public String getActiveBatches () {
    return "GET Active Batches";
  }
}
