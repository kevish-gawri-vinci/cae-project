package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.UpdateImageRequest;
import be.vinci.ipl.cae.services.PhotoService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;


/**
 * PhotoController tohandle all requests related to photos.
 */
@RestController
@RequestMapping("/photos")
public class PhotoController {

  private PhotoService photoService;

  /**
   * Constructor of PhotoController.
   *
   * @param photoService is the injected photoService.
   */
  public PhotoController(PhotoService photoService) {
    this.photoService = photoService;
  }

  /**
   * Gets all the picture URL matching the param.
   *
   * @role Producer
   * @return a list of past batches
   */
  @GetMapping("/get")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public List<String> getPicturesByName(@RequestParam String param) {
    return photoService.getPhotoByProductName(param);
  }

  /**
   * Update the url of the picture.
   *
   * @param details mapped request body.
   * @param request request set in the filter.
   */
  @PutMapping("/update")
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  public void updatePictureUrl(
      @Valid @RequestBody UpdateImageRequest details,
      HttpServletRequest request) {
    Long requesterId = (Long) request.getAttribute("requesterId");
    photoService.updatePhoto(details, requesterId);
  }
}
