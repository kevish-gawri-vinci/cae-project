package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Entity
@Table(name = "product_reservation")
@Data
@NoArgsConstructor
@IdClass(ProductReservationId.class)
public class ProductReservation {
  @Id
  @Column(name = "reservation_id") // FK et PK en même temps
  private Long reservationId;

  @Id
  @Column(name = "batch_id") // FK et PK en même temps
  private Long batchId;

  @OneToOne
  @MapsId // Utilisation de la PK de User comme PK de Customer
  @JoinColumn(name = "reservation_id", referencedColumnName = "id", nullable = false) // Liaison avec User
  private Reservation reservation;

  @OneToOne
  @MapsId // Utilisation de la PK de User comme PK de Customer
  @JoinColumn(name = "batch_id", referencedColumnName = "id", nullable = false) // Liaison avec User
  private Batch batch;

  @Column(name = "quantity", nullable = false)
  private int quantity;

  @Column(name = "price", nullable = false)
  private double price;

}

class ProductReservationId implements Serializable {
  private Long reservationId;
  private Long batchId;
}
