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
  @NotBlank(message = "Champs de lot invalide")
  private Long id;

  @NotBlank(message = "URL invalide")
  private String pictureUrl;
}
