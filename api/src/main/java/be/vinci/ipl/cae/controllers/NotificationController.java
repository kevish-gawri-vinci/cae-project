package be.vinci.ipl.cae.controllers;

import be.vinci.ipl.cae.models.dtos.NotificationDto;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.NotificationService;
import java.util.List;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * notificationController to handle all request.
 * related to notification.
 *
 */
@RestController
@RequestMapping("/notifications")
public class NotificationController {

  private final NotificationService notificationService;

  /**
   * constructor of notification controller.
   *
   * @param notificationService is the injected notificationService
   */
  public NotificationController(NotificationService notificationService) {
    this.notificationService = notificationService;
  }

  /**
   * get all the notification destined to the user.
   *
   * @return list of notificationDto
   */
  @GetMapping({"/", ""})
  public List<NotificationDto> getNotifications() {
    User requester = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    return notificationService.findAll(requester.getId());
  }


  /**
   * change is_read from notification to true.
   *
   * @param id id of the notification
   */
  @PostMapping("/{id}/is-read")
  public void changeIsRead(@PathVariable long id) {
    notificationService.notificationBeenRead(id);
  }

}
