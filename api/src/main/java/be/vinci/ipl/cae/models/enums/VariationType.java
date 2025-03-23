package be.vinci.ipl.cae.models.enums;

/**
 * Enum of every stock variation type, used in StockVariation entity.
 */
public enum VariationType {
  INSTORE("in_store"),
  RESERVATION("reservation");

  private String type;

  VariationType(String type) {
    this.type = type;
  }

  public String getType() {
    return type;
  }
}
