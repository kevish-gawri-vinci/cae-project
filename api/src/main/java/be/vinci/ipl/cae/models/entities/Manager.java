package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * Producer entity.
 */
@Entity
@Table(name = "managers")
@Data
@NoArgsConstructor
public class Manager {
  @Id
  @Column(name = "user_id") // FK et PK en même temps
  private Long id;

  @OneToOne
  @MapsId // Utilisation de la PK de User comme PK de Customer
  @JoinColumn(name = "user_id", referencedColumnName = "id", nullable = true) // Liaison avec User
  private User user;

  @ManyToOne
  @JoinColumn(name = "created_by", nullable = true, referencedColumnName = "user_id")
  private Manager createdBy;
}
