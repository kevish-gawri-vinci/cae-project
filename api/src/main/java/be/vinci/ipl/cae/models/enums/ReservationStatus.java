package be.vinci.ipl.cae.models.enums;

/**
 * Enum of every status possible for a reservation, used in Reservation entity.
 */
public enum ReservationStatus {
  CREATED("created"),
  CANCELED("canceled"),
  RETRIEVED("retrieved"),
  PAID("paid");

  private String status;

  ReservationStatus(String status) {
    this.status = status;
  }

  public String getStatus() {
    return status;
  }
}
