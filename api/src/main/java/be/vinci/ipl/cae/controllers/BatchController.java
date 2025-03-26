package be.vinci.ipl.cae.controllers;

import org.springframework.security.access.prepost.PreAuthorize;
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
}
