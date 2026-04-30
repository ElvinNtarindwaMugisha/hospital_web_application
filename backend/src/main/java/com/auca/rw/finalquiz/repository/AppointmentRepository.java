package com.auca.rw.finalquiz.repository;

import com.auca.rw.finalquiz.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
}
