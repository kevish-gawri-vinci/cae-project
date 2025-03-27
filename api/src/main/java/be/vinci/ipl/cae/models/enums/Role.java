package be.vinci.ipl.cae.models.enums;

/**
 * Enum of each possible role, used in the Users entity.
 */
public enum Role {
  CUSTOMER("customer"),
  PRODUCER("producer"),
  MANAGER("manager"),
  VOLUNTEER("volunteer");

  private String role;

  Role(String role) {
    this.role = role;
  }

  public String getRole() {
    return role;
  }

  /**
   * Compares if the enum is equal to the role.
   *
   * @param name is the role in string
   * @return true if equal
   */
  public boolean compare(String name) {
    return this.role.equals(name);
  }
}

