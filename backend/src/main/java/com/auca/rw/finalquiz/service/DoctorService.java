package com.auca.rw.finalquiz.service;

import com.auca.rw.finalquiz.model.Doctor;
import com.auca.rw.finalquiz.repository.DoctorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DoctorService {

    private final DoctorRepository repo;

    public DoctorService(DoctorRepository repo) {
        this.repo = repo;
    }

    public List<Doctor> getAllDoctors() {
        return repo.findAll();
    }

    public Doctor getDoctor(Long id) {
        return repo.findById(id).orElse(null);
    }

    public Doctor save(Doctor doctor) {
        return repo.save(doctor);
    }

    public Doctor update(Long id, Doctor updatedDoctor) {
        return repo.findById(id).map(doctor -> {
            doctor.setFullName(updatedDoctor.getFullName());
            doctor.setSpecialization(updatedDoctor.getSpecialization());
            doctor.setDepartment(updatedDoctor.getDepartment());
            doctor.setAvailable(updatedDoctor.isAvailable());
            return repo.save(doctor);
        }).orElse(null);
    }
}

