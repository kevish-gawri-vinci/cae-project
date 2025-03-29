package be.vinci.ipl.cae.models.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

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
