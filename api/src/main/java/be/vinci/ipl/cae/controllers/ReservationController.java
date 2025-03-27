package be.vinci.ipl.cae.controllers;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

/**
 * Reservation controller.
 */
@Controller
@RequestMapping("/reservations")
public class ReservationController {

  /**
   * Finalizes a reservation.
   *
   * @role Client
   * @return an empty response on success.
   */
  @PostMapping("/finalize")
  @PreAuthorize("hasRole('ROLE_CUSTOMER')")
  public String finalizeReservation() {
    return "Reservation created! ";
  }
}
