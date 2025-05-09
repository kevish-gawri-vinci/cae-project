package be.vinci.ipl.cae.models.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO of MonthlySale, used as response body of sales for dashboard.
 */
@Data
@NoArgsConstructor
public class MonthlySale {
  private int month;
  private int year;
  private double totalSales;
  private int totalNumberOfSales;
  private int receivedQuantity;
  private int soldQuantity;
  private double avgUnitPrice;
}
