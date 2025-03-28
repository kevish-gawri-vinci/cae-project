package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * ReservationStatus entity for saving every possible status of a reservation.
 */
@Entity
@Table(name = "reservation_status")
@Data
@NoArgsConstructor
public class ReservationStatus {
  @Id
  private String status;
}
