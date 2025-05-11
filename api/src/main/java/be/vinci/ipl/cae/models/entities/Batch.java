package be.vinci.ipl.cae.models.entities;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDate;

import jakarta.persistence.Version;
import lombok.Data;
import lombok.NoArgsConstructor;


/**
 * Batch entity.
 */
@Entity
@Table(name = "batches")
@NoArgsConstructor
@Data
public class Batch {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne
  @JoinColumn(name = "product", nullable = false)
  private Product product;

  @ManyToOne
  @JoinColumn(name = "producer", nullable = false)
  private Producer producer;

  @ManyToOne
  @JoinColumn(name = "photo", nullable = false)
  private Photo photo;

  @ManyToOne
  @JoinColumn(name = "status", nullable = false)
  private BatchStatus status;

  @Column(name = "unit_price", nullable = false)
  private double unitPrice;

  @Column(name = "availability_date", nullable = false)
  private LocalDate availabilityDate;

  @Column(name = "delivery_date", nullable = true)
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

  @Version
  private Long version;

}
