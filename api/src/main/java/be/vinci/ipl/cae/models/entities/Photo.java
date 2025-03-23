package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "photos")
@Data
@NoArgsConstructor
public class Photo {
  @Id
  @GeneratedValue
  private Long id;

  @Column(name = "url")
  private String url;

  @ManyToOne
  @JoinColumn(name="product", nullable = false)
  private Product product;
}
