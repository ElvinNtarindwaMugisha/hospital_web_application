package com.auca.rw.finalquiz.service;

import com.auca.rw.finalquiz.model.Appointment;
import com.auca.rw.finalquiz.repository.AppointmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
@Service

public class AppointmentService {

    private final AppointmentRepository repo;

    public AppointmentService(AppointmentRepository repo) {
        this.repo = repo;
    }

    public List<Appointment> getAllAppointments() {
        return repo.findAll();
    }
    public Appointment save(Appointment appointment) {
        return repo.save(appointment);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
