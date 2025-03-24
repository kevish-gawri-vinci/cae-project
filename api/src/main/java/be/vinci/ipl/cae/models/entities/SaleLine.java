package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * SaleLine entity linked with batch and sale.
 */
@Entity
@Table(name = "sale_lines")
@Data
@NoArgsConstructor
public class SaleLine {

  @EmbeddedId
  private SaleLineId id;

  @ManyToOne
  @MapsId("batchId")
  @JoinColumn(name = "batch_id", nullable = false)
  private Batch batch;

  @ManyToOne
  @MapsId("saleId")
  @JoinColumn(name = "sale_id", nullable = false)
  private Sale sale;

  @Column(name = "quantity", nullable = false)
  private int quantity;

  @Column(name = "line_price", nullable = false)
  private double linePrice;
}
