package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.BatchProposalDto;
import be.vinci.ipl.cae.models.dtos.BatchResponse;
import be.vinci.ipl.cae.services.BatchService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

/**
 * AuthController to handle user authentication.
 */
@RestController
@RequestMapping("/batches")
public class BatchController {

  private final BatchService batchService;

  /**
   * Constructor of the BatchController.
   *
   * @param batchService is the injected service.
   */
  public BatchController(BatchService batchService) {
    this.batchService = batchService;
  }

  /**
   * Creates a new batch.
   *
   * @role Producer
   */
  @PostMapping("/new")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public void createNewBatch(
      @Valid @RequestPart BatchProposalDto details,
      HttpServletRequest request,
      @RequestPart("photoFile") MultipartFile imageFile) {
    System.out.println(details);
    Long producerId = (Long) request.getAttribute("requesterId");
    batchService.addBatch(details, producerId, imageFile);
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

  /**
   * Gets every batches of a producer.
   *
   * @role Producer
   * @return a list of active batches
   */
  @GetMapping("/all")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public List<BatchResponse> getAllBatches(HttpServletRequest request) {
    Long producerId = (Long) request.getAttribute("requesterId");
    return batchService.getAllBatches(producerId);
  }
}
