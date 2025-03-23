package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * ProductReservation entity.
 */
@Entity
@Table(name = "product_reservation")
@Data
@NoArgsConstructor
@IdClass(ProductReservationId.class)
public class ProductReservation {
  @Id
  @Column(name = "reservation_id")
  private Long reservationId;

  @Id
  @Column(name = "batch_id")
  private Long batchId;

  @OneToOne
  @MapsId
  @JoinColumn(name = "reservation_id", referencedColumnName = "id", nullable = false)
  private Reservation reservation;

  @OneToOne
  @MapsId
  @JoinColumn(name = "batch_id", referencedColumnName = "id", nullable = false)
  private Batch batch;

  @Column(name = "quantity", nullable = false)
  private int quantity;

  @Column(name = "price", nullable = false)
  private double price;

}

