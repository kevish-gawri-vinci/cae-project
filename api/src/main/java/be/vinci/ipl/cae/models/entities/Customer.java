package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Customer entity.
 */
@Entity
@Table(name = "customers")
@Data
@NoArgsConstructor
public class Customer {
  @Id
  @Column(name = "user_id") // FK et PK en même temps
  private Long id;

  @OneToOne
  @MapsId // Utilisation de la PK de User comme PK de Customer
  @JoinColumn(name = "user_id", referencedColumnName = "id", nullable = true) // Liaison avec User
  private User user;
}
