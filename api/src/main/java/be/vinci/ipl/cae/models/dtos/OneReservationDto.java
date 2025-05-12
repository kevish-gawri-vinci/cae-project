package be.vinci.ipl.cae.models.dtos;

import java.time.LocalDate;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * OneReservation Dto containing details of a reservation.
 */
@Data
@NoArgsConstructor
public class OneReservationDto {
  private Long id;
  private LocalDate retrievalDate;
  private double totalPrice;
  private String status;
  private int totalQuantity;
  private String firstName;
  private String lastName;
  private Long version;
}
