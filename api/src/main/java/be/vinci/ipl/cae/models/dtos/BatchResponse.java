package be.vinci.ipl.cae.models.dtos;

import java.time.LocalDate;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response DTO for batch objects.
 */
@Data
@NoArgsConstructor
public class BatchResponse {
  private Long id;
  private ProductResponse product;
  private double unitPrice;
  private LocalDate availabilityDate;
  private PhotoResponse photo;
  private int stock;
  private int soldQuantity;
  private int reservedQuantity;
  private String status;
}
