package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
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
public class ProductReservation {
  @EmbeddedId
  private ProductReservationId id;

  @OneToOne
  @MapsId("reservationId")
  @JoinColumn(name = "reservation_id", referencedColumnName = "id", nullable = false)
  private Reservation reservation;

  @OneToOne
  @MapsId("batchId")
  @JoinColumn(name = "batch_id", referencedColumnName = "id", nullable = false)
  private Batch batch;

  @Column(name = "quantity", nullable = false)
  private int quantity;

  @Column(name = "price", nullable = false)
  private double price;

}

