package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Producer entity.
 */
@Entity
@Table(name = "producers")
@Data
@NoArgsConstructor
public class Producer {
  //TODO Trouver un autre moyen de faire ça
  @Id
  @Column(name = "user_id") // FK et PK en même temps
  private Long id;

  @OneToOne
  @MapsId // Utilisation de la PK de User comme PK de Customer
  @JoinColumn(name = "user_id", referencedColumnName = "id", nullable = true) // Liaison avec User
  private User user;

  @Column(name = "company", nullable = false)
  private String company;
}

