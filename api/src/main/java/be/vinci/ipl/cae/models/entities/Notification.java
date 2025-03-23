package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Date;

@Entity
@Table(name = "notifications")
@Data
@NoArgsConstructor
public class Notification {

  @Id
  @GeneratedValue
  private Long id;

  @OneToOne
  @JoinColumn(name = "batch", nullable = false)
  private Batch batch;

  @Column(name = "message", nullable = false)
  private String message;

  @Column(name = "date_time", nullable = false)
  private Date dateTime;

  @Column(name = "is_read", nullable = false)
  private boolean isRead;

}
