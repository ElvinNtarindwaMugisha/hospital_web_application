package com.auca.rw.finalquiz.repository;

import com.auca.rw.finalquiz.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
}
