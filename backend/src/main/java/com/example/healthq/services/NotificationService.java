package com.example.healthq.services;

import com.example.healthq.models.Notification;
import com.example.healthq.repositories.NotificationRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class NotificationService {
    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) { this.notificationRepository = notificationRepository; }
    public Notification save(Notification notification) { return notificationRepository.save(notification); }
    public List<Notification> findByUserId(Long userId) { return notificationRepository.findByUserId(userId); }
}
