package be.vinci.ipl.cae.models.enums;

/**
 * Enum of each possible role, used in the Users entity.
 */
public enum Role {
  CUSTOMER("customer"),
  PRODUCER("producer"),
  MANAGER("manager");

  private String role;

  Role(String role) {
    this.role = role;
  }

  public String getRole() {
    return role;
  }
}

