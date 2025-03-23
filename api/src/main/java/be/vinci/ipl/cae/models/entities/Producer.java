package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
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
  @Column(name = "user_id")
  private Long id;

  @OneToOne
  @MapsId
  @JoinColumn(name = "user_id", referencedColumnName = "id", nullable = true)
  private User user;

  @Column(name = "company", nullable = false)
  private String company;
}

