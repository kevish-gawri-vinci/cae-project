package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO to map the request body of /photos/update.
 */
@Data
@NoArgsConstructor
public class UpdateImageRequest {

  @NotBlank(message = "URL invalide")
  private String pictureUrl;
}
