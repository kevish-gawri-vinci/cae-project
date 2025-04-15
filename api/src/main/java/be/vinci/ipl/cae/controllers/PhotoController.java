package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.UpdateImageRequest;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.PhotoService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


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
   * @return a list of past batches
   */
  @GetMapping({"/", ""})
  @PreAuthorize("hasRole('ROLE_PRODUCER')")
  // REFACTORED
  public List<String> getPicturesByName(@RequestParam String param) {
    return photoService.getPhotoByProductName(param);
  }
}
