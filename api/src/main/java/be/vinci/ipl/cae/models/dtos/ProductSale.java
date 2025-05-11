package be.vinci.ipl.cae.models.dtos;

import java.util.List;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO of ProductSale for dashboard sales.
 */
@Data
@NoArgsConstructor
public class ProductSale {
  private String productName;
  private Long productId;
  private List<MonthlySale> monthlySales;
}
