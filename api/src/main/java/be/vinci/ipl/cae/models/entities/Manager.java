package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;


/**
 * Producer entity.
 */
@Entity
@Table(name = "managers")
@Data
@NoArgsConstructor
public class Manager {
  @Id
  @Column(name = "user_id")
  private Long id;

  @OneToOne
  @MapsId
  @JoinColumn(name = "user_id", referencedColumnName = "id", nullable = true)
  private User user;

  @ManyToOne
  @JoinColumn(name = "created_by", nullable = true, referencedColumnName = "user_id")
  private Manager createdBy;
}
