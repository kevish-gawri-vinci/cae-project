package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.ReservationDetails;
import be.vinci.ipl.cae.services.ReservationService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.apache.coyote.Response;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.client.HttpStatusCodeException;

/**
 * Reservation controller.
 */
@Controller
@RequestMapping("/reservations")
public class ReservationController {

  private final ReservationService reservationService;

  public ReservationController(ReservationService reservationService) {
    this.reservationService = reservationService;
  }

  /**
   * Finalizes a reservation.
   *
   * @role Client
   * @return an empty response on success.
   */
  @PostMapping("/finalize")
  @PreAuthorize("hasRole('ROLE_CUSTOMER')")
  public ResponseEntity<Object> finalizeReservation(@Valid @RequestBody ReservationDetails details, HttpServletRequest request) {
    Long customerId = (Long) request.getAttribute("requesterId");
    reservationService.finalizeReservation(details, customerId);
    return ResponseEntity.ok(null);
  }
}
