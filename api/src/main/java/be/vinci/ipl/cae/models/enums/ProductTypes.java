package be.vinci.ipl.cae.models.enums;

/**
 * Enum of every product type possible, used in Product entity.
 */
public enum ProductTypes {
  VEGETABLE("vegetable"),
  FRUIT("fruit"),
  BAKERY("bakery"),
  MEAT("meat"),
  DAIRY("dairy"),
  DRINK("drink"),
  OTHER("other");

  private String value;

  ProductTypes(String value) {
    this.value = value;
  }

  public String getValue() {
    return value;
  }
}
