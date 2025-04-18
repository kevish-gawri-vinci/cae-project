package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.BatchProposalDto;
import be.vinci.ipl.cae.models.dtos.BatchResponse;
import be.vinci.ipl.cae.models.dtos.InSaleBatchDto;
import be.vinci.ipl.cae.models.dtos.BatchDecisionDto;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.BatchService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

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
   */
  @PostMapping("/")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  // REFACTORED
  public void createNewBatch(
      @Valid @RequestPart BatchProposalDto details,
      HttpServletRequest request,
      @RequestPart("photoFile") MultipartFile imageFile) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    batchService.addBatch(details, requester, imageFile);
  }

  /**
   * Gets all the batches of a producer filtered by type.
   *
   * @return a list of past batches
   */
  //TODO UPDATE DOCUMENTATION FOR NEW REQUEST PARAM TYPE
  @GetMapping({"", "/"})
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  // REFACTORED
  public List<BatchResponse> getPastBatches(@RequestParam String type) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    switch (type) {
      case "all":
        return batchService.getAllBatches(requester);
      case "past":
        return batchService.getPastBatches(requester);
      case "active":
        return batchService.getActiveBatches(requester);
      default:
        //TODO CHECK FOR ITERATION 3
        throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Requête invalide.");
    }
  }

  @GetMapping("/in-sale")
  // REFACTORED
  public List<InSaleBatchDto> getInSaleProducts() {
    return batchService.getInSaleBatches();
  }

  @PostMapping("/{id}/proposal")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public void refuseOrAcceptBatch (@PathVariable Long id, @Valid @RequestBody BatchDecisionDto requestDto ) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    if (requestDto.getDecision().equals("accept")) {
      batchService.acceptBatch(id, requester.getId());
    } else if (requestDto.getDecision().equals("refuse")) {
      batchService.refuseBatch(id, requester.getId(), requestDto.getReason());
    }
  }


  @GetMapping("/proposed")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public List<InSaleBatchDto> getBatchesProposed () {
    return batchService.getProposedBatchesManager();
  }

  @PostMapping("/{id}/delivered")
  @PreAuthorize("hasAnyRole('ROLE_MANAGER', 'ROLE_VOLUNTEER')")
  public void deliverBatch (@PathVariable Long id ) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    batchService.deliveredBatch(id, requester.getId());
  }

  @GetMapping("/accepted")
  @PreAuthorize("hasAnyRole('ROLE_MANAGER', 'ROLE_VOLUNTEER')")
  public List<InSaleBatchDto> getAcceptedBatches () {
    return batchService.getAcceptedBatchesManager();
  }
}
