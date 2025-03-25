package be.vinci.ipl.cae.models.enums;

/**
 * Enum of every status possible for a batch, used in the batch entity.
 */
public enum BatchStatus {
  ACCEPTED("accepted"),
  REFUSED("refused"),
  PROPOSED("proposed"),
  SOLDOUT("sold_out"),
  RETRIEVED("retrieved");

  private String status;

  BatchStatus(String status) {
    this.status = status;
  }

  public String getStatus() {
    return status;
  }
}
