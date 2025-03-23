package be.vinci.ipl.cae.models.entities;

import be.vinci.ipl.cae.models.enums.ReservationStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDate;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Reservation entity.
 */
@Entity
@Table(name = "reservations")
@Data
@NoArgsConstructor
public class Reservation {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne
  @JoinColumn(name = "customer", nullable = false)
  private Customer customer;

  @Column(name = "status", nullable = false)
  private ReservationStatus status;

  @Column(name = "reservation_date", nullable = false)
  private LocalDate reservationDate;

  @Column(name = "retrieval_date", nullable = false)
  private LocalDate retrievalDate;

  @Column(name = "total_price", nullable = false)
  private double totalPrice;
}

