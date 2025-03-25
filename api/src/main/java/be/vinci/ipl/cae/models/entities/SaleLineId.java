package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import java.io.Serializable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * SaleLineId class for composite PK of SaleLine entity.
 */
@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SaleLineId implements Serializable {
  @Column
  private Long batchId;

  @Column
  private Long saleId;
}
