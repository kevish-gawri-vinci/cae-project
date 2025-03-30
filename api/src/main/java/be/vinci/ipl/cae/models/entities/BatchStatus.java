package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Batch Status entity for enum [accepted, refused, proposed, sold_out, retrieved].
 */
@Entity
@Table(name = "batch_status")
public class BatchStatus {
  @Id
  private String status;
}
