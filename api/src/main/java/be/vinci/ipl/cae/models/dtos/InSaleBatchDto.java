package be.vinci.ipl.cae.models.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for in sale batches.
 */
@Data
@NoArgsConstructor
public class InSaleBatchDto {
  private Long id;
  private String photoUrl;
  private double unitPrice;
  private int availableQuantity;
  private String name;
  private String unit;
  private String type;
  private String description;
  private Long version;
}
