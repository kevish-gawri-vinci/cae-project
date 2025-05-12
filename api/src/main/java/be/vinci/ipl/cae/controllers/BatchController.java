package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.BatchDecisionDto;
import be.vinci.ipl.cae.models.dtos.BatchProposalDto;
import be.vinci.ipl.cae.models.dtos.BatchRemoveDto;
import be.vinci.ipl.cae.models.dtos.BatchResponse;
import be.vinci.ipl.cae.models.dtos.InSaleBatchDto;
import be.vinci.ipl.cae.models.dtos.UpdateImageRequest;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.BatchService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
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
      @RequestPart(value = "photoFile", required = false) MultipartFile imageFile) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    if (imageFile == null && (details.getPhotoUrl() == null || details.getPhotoUrl().isBlank())
        ||
        imageFile != null && details.getPhotoUrl() != null && !details.getPhotoUrl().isBlank()
    ) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Image invalide");
    }
    batchService.addBatch(details, requester, imageFile);
  }

  /**
   * Gets all the batches of a producer filtered by type.
   *
   * @return a list of past batches
   */
  @GetMapping({"", "/"})
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  // REFACTORED
  public List<BatchResponse> getBatches(@RequestParam String type) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    switch (type) {
      case "all":
        return batchService.getAllBatches(requester);
      case "past":
        return batchService.getPastBatches(requester);
      case "active":
        return batchService.getActiveBatches(requester);
      default:
        throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Requête invalide.");
    }
  }

  @GetMapping("/in-sale")
  // REFACTORED
  public List<InSaleBatchDto> getInSaleProducts() {
    return batchService.getInSaleBatches();
  }

  /**
   * Update a picture of a batch with an existing picture.
   *
   * @param id id of the batch
   * @param request contains the url of the new photo
   */
  @PutMapping("/{id}/photo/select")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public void updatePhoto(
      @NotNull @PathVariable Long id,
      @Valid @RequestBody UpdateImageRequest request) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    batchService.updatePhotoWithExistingOne(id, request.getPictureUrl(), requester);
  }

  /**
   * Update a picture of a batch with an new picture.
   *
   * @param id id of the batch
   * @param imageFile is the new image file of the batch
   */
  @PostMapping("/{id}/photo/upload")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public void uploadNewPhoto(
      @NotNull @PathVariable Long id,
      @RequestPart("photoFile") MultipartFile imageFile) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    batchService.updatePhotoWithNewOne(id, imageFile, requester);
  }

  /**
   * Accepts or refuses a batch proposal based on the decision provided in the request.
   *
   * @param id of the batch to be accepted or refused
   * @param requestDto the decision "accept" or "refuse" and optionally a reason for refusal
   */
  @PostMapping("/{id}/proposal")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public void refuseOrAcceptBatch(
      @PathVariable Long id,
      @Valid @RequestBody BatchDecisionDto requestDto) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    if ("accept".equals(requestDto.getDecision())) {
      batchService.acceptBatch(id, requester.getId(), requestDto);
    } else if ("refuse".equals(requestDto.getDecision())) {
      batchService.refuseBatch(id, requester.getId(), requestDto);
    }
  }

  /**
   * Get all the batches proposed to the manager.
   *
   * @return a list of batches proposed to the manager
   */
  @GetMapping("/proposed")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public List<InSaleBatchDto> getBatchesProposed() {
    return batchService.getProposedBatchesManager();
  }

  /**
   * update the batch status of accepted to avaibility.
   *
   * @param id of batch
   */
  @PostMapping("/{id}/delivered")
  @PreAuthorize("hasAnyRole('ROLE_MANAGER', 'ROLE_VOLUNTEER')")
  public void deliverBatch(@PathVariable Long id, @RequestBody @NotNull Long version) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    System.out.println("VERSIOOOOON " + version);
    batchService.deliveredBatch(id, version);
  }

  /**
   * Retrieves the list of accepted batches that are available for sale.
   *
   * @return a list of batch with accepted status
   */
  @GetMapping("/accepted")
  @PreAuthorize("hasAnyRole('ROLE_MANAGER', 'ROLE_VOLUNTEER')")
  public List<InSaleBatchDto> getAcceptedBatches() {
    return batchService.getAcceptedBatchesManager();
  }

  /**
   * Retrieves the id of a batch to remove his quantity.
   *
   * @param id of the batch
   * @param request quantity of batch
   */
  @PostMapping("/{id}/remove-stock")
  @PreAuthorize("hasAnyRole('ROLE_MANAGER', 'ROLE_VOLUNTEER')")
  public void removeStock(@PathVariable Long id, @RequestBody BatchRemoveDto request) {
    batchService.removeFromStock(id, request.getQuantity());
  }
}
