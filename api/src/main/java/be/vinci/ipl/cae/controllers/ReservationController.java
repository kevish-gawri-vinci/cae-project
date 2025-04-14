package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.ReservationDetails;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.ReservationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Reservation controller.
 */
@Controller
@RequestMapping("/reservations")
public class ReservationController {

  private final ReservationService reservationService;
  /**
   * Constructor of the ReservationController.
   *
   * @param reservationService is the injected service.
   */

  public ReservationController(ReservationService reservationService) {
    this.reservationService = reservationService;
  }

  /**
   * Finalizes a reservation.
   */
  @PostMapping("/finalize")
  @PreAuthorize("hasRole('ROLE_CUSTOMER')")
  @ResponseStatus(HttpStatus.OK)
  public void finalizeReservation(
      @Valid @RequestBody ReservationDetails details) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    reservationService.finalizeReservation(details, requester);
  }
}
