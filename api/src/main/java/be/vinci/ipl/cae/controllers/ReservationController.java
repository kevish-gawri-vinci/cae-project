package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.OneReservationDto;
import be.vinci.ipl.cae.models.dtos.ProductInReservationDto;
import be.vinci.ipl.cae.models.dtos.ReservationDetails;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.ReservationService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;


/**
 * Reservation controller.
 */
@RestController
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

  /**
   * Gets every reservation of a customer.
   *
   * @return List of objects containing the details of each reservation
   */
  @GetMapping({"/", ""})
  @PreAuthorize("hasRole('ROLE_CUSTOMER')")
  public List<OneReservationDto> getMyReservations() {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    return reservationService.getReservations(requester);
  }

  /**
   * Gets one reservation of a customer.
   *
   * @return List of objects containing the details of each reservation
   */
  @GetMapping({"/{id}" })
  @PreAuthorize("hasRole('ROLE_CUSTOMER')")
  public List<ProductInReservationDto> getMyReservations(@PathVariable Long id) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    return reservationService.getOneReservation(requester, id);
  }

  /**
   * Post request to cancel a reservation.
   *
   * @param id id of the reservation to be canceled
   */
  @PostMapping("/{id}/cancel")
  @PreAuthorize("hasRole('ROLE_CUSTOMER')")
  public void cancelReservation(@PathVariable Long id) {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    reservationService.cancelMyReservation(id, requester);
  }

  /**
   * Post endpoint to complete the reservation and mark is as retrieved.
   *
   * @param id id of the reservation
   */
  @PostMapping("/{id}/retrieve")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public void markResAsRetrieved(@PathVariable Long id) {
    reservationService.markReservationAsRetrieved(id);
  }

  /**
   * Post endpoint to abandon a reservation.
   *
   * @param id id of the reservation
   */
  @PostMapping("/{id}/abandon")
  @PreAuthorize("hasRole('ROLE_MANAGER')")
  public void abandonReservation(@PathVariable Long id) {
    reservationService.abandonReservation(id);
  }
}
