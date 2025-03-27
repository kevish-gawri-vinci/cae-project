package be.vinci.ipl.cae.models.enums;

/**
 * Enums of different units offered by the app.
 */
public enum UnitType {
  KILOGRAM("kg"),
  LITER("l"),
  PIECE("pc");

  private String unit;


  UnitType(String unit) {
    this.unit = unit;
  }

  public String getUnit() {
    return unit;
  }
}
