package be.vinci.ipl.cae.models.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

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

enum VariationType {
  INSTORE("in_store"),
  RESERVATION("reservation");

  private String type;

  VariationType(String type){
    this.type = type;
  }

  public String getType() {
    return type;
  }
}