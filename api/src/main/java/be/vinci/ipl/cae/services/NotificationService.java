package be.vinci.ipl.cae.services;

import be.vinci.ipl.cae.exceptions.ResourceNotFoundException;
import be.vinci.ipl.cae.models.dtos.InSaleBatchDto;
import be.vinci.ipl.cae.models.dtos.NotificationDto;
import be.vinci.ipl.cae.models.entities.Batch;
import be.vinci.ipl.cae.models.entities.Notification;
import be.vinci.ipl.cae.repositories.NotificationRepository;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;

/**
 * Notification service.
 */
@Service
public class NotificationService {
  private final NotificationRepository notificationRepository;

  /**
   * constructor of notificationService.
   *
   * @param notificationRepository in the repository of notification
   */
  public NotificationService(NotificationRepository notificationRepository) {
    this.notificationRepository = notificationRepository;
  }

  /**
   * get all notification destined to this user.
   *
   * @param user is the id of user
   * @return list of notificationDto
   */
  public List<NotificationDto> findAll(Long user) {
    List<Notification> notifications =  notificationRepository.findByBatchProducerId(user);
    List<NotificationDto> notificationDtos = new ArrayList<>();
    for (Notification notification : notifications) {
      NotificationDto notificationDto = buildNotificationDto(notification);
      notificationDtos.add(notificationDto);
    }
    return notificationDtos;
  }

  /**
   * change the is_read of the notification.
   *
   * @param notificationId of the notification
   */
  public void notificationBeenRead(Long notificationId) {
    Notification notification = notificationRepository.findById(notificationId).orElse(null);
    if (notification == null) {
      throw new ResourceNotFoundException();
    }
    notification.setRead(true);
    notificationRepository.save(notification);
  }

  /**
   * create a notification.
   *
   * @param batch is the notification subject
   * @param reason de notification
   * @param body of the notification
   */
  public void createNotification(Batch batch, String body, String reason) {
    Notification notification = new Notification();
    notification.setBatch(batch);
    notification.setReason(reason);
    notification.setMessage(body);
    notification.setDateTime(LocalDate.now());
    notification.setRead(false);
    notificationRepository.save(notification);
  }

  private NotificationDto buildNotificationDto(Notification notification) {
    NotificationDto notificationDto = new NotificationDto();
    notificationDto.setId(notification.getId());
    InSaleBatchDto inSaleBatch = new InSaleBatchDto();
    inSaleBatch.setName(notification.getBatch().getProduct().getName());
    inSaleBatch.setDescription(notification.getBatch().getProduct().getDescription());
    inSaleBatch.setPhotoUrl(notification.getBatch().getPhoto().getUrl());
    inSaleBatch.setAvailableQuantity(notification.getBatch().getAvailableQuantity());
    inSaleBatch.setUnitPrice(notification.getBatch().getUnitPrice());
    inSaleBatch.setUnit(notification.getBatch().getProduct().getUnit().getUnit());
    inSaleBatch.setId(notification.getBatch().getId());
    inSaleBatch.setType(notification.getBatch().getProduct().getType().getType());
    notificationDto.setInSaleBatchDto(inSaleBatch);
    notificationDto.setIsRead(notification.isRead());
    notificationDto.setMessage(notification.getMessage());
    notificationDto.setDateTime(notification.getDateTime());
    notificationDto.setReason(notification.getReason());
    return notificationDto;
  }


}
