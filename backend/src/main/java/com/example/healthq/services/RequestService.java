package com.example.healthq.services;

import com.example.healthq.models.Request;
import com.example.healthq.repositories.RequestRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RequestService {
    private final RequestRepository requestRepository;

    public RequestService(RequestRepository requestRepository) { this.requestRepository = requestRepository; }
    public Request save(Request request) { return requestRepository.save(request); }
    public List<Request> findByUserId(Long userId) { return requestRepository.findByUserId(userId); }
    public List<Request> findAll() { return requestRepository.findAll(); }
    public Request findById(Long id) { return requestRepository.findById(id).orElse(null); }
    public void delete(Long id) { requestRepository.deleteById(id); }
}
