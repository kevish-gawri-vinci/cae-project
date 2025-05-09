package be.vinci.ipl.cae.models.dtos;

import java.util.List;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
public class ProductSale {
  private String productName;
  private Long productId;
  private List<MonthlySale> monthlySales;
}
