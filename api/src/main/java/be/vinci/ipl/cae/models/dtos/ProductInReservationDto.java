package be.vinci.ipl.cae.models.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response DTO for products in a reservation.
 */
@Data
@NoArgsConstructor
public class ProductInReservationDto {
  private int quantity;
  private String productName;
  private double unitPrice;
  private double linePrice;
  private String unit;
}
