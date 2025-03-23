package be.vinci.ipl.cae.models.entities;

import be.vinci.ipl.cae.models.enums.VariationType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * StockVariation entity.
 */
@Entity
@Table(name = "stock_variation")
@Data
@NoArgsConstructor
public class StockVariation {
  @Id
  @GeneratedValue
  private Long id;

  @ManyToOne
  @JoinColumn(name = "batch", nullable = false)
  private Batch batch;

  @Column(name = "type", nullable = false)
  private VariationType type;

  @Column (name = "note", nullable = true)
  private String note;
}

