package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Batch Status entity for enum [accepted, refused, proposed, sold_out, retrieved].
 */
@Entity
@Table(name = "batch_status")
@Data
@NoArgsConstructor
public class BatchStatus {
  @Id
  private String status;
}
