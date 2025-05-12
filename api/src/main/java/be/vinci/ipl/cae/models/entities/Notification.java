package be.vinci.ipl.cae.models.entities;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GenerationType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import java.time.LocalDate;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Notification entity.
 */
@Entity
@Table(name = "notifications")
@Data
@NoArgsConstructor
public class Notification {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @OneToOne
  @JoinColumn(name = "batch", nullable = false)
  private Batch batch;

  @Column(name = "message", nullable = false)
  private String message;

  @Column(name = "reason", nullable = true)
  private String reason;

  @Column(name = "date_time", nullable = false)
  private LocalDate dateTime;

  @Column(name = "is_read", nullable = false)
  private boolean isRead;

}
