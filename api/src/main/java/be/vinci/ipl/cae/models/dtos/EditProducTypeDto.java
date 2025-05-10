package be.vinci.ipl.cae.models.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * post dto to edit product type.
 */
@Data
@NoArgsConstructor
public class EditProducTypeDto {
  private String newProductType;
  private String oldProductType;
}
