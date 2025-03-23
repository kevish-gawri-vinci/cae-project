package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name = "batches")
@NoArgsConstructor
@Data
public class Batch {
  @Id
  @GeneratedValue
  private Long id;

  @ManyToOne
  @JoinColumn(name="product", nullable = false)
  private Product product;

  @ManyToOne
  @JoinColumn(name = "producer", nullable = false)
  private Producer producer;

  @ManyToOne
  @JoinColumn(name = "photo", nullable = false)
  private Photo photo;

  //TODO column status
  @Column(name = "status", nullable = false)
  private BatchStatus status;

  @Column(name="unit_price", nullable = false)
  private double unitPrice;

  @Column(name = "availability_date", nullable = false)
  private LocalDate availabilityDate;

  @Column(name = "delivery_date", nullable = false)
  private LocalDate deliveryDate;

  @Column(name = "available_quantity", nullable = false)
  private int availableQuantity;

  @Column(name = "sold_quantity", nullable = false)
  private int soldQuantity;

  @Column(name = "reserved_quantity", nullable = false)
  private int reservedQuantity;

  @ManyToOne
  @JoinColumn(name = "approved_by", nullable = true)
  private Manager approvedBy;

}

enum BatchStatus {
  ACCEPTED("accepted"),
  REFUSED("refused"),
  PROPOSED("proposed"),
  SOLDOUT("sold_out"),
  RETRIEVED("retrieved");

  private String status;

  BatchStatus(String status) {
    this.status = status;
  }

  public String getStatus() {
    return status;
  }
}
