package be.vinci.ipl.cae.models.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO to map the request body of /photos/update.
 */
@Data
@NoArgsConstructor
public class UpdateImageRequest {

  private Long id;

  @NotBlank(message = "URL invalide")
  private String pictureUrl;
}
