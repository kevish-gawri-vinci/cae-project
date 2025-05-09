package be.vinci.ipl.cae.models.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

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
