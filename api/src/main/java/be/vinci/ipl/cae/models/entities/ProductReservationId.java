package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Embeddable;
import java.io.Serializable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


/**
 * Class for composite PK of the ProductReservation entity.
 */
@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductReservationId implements Serializable {
  private Long reservationId;

  private Long batchId;
}
