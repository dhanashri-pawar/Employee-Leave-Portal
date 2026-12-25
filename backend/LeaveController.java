package com.hr.leaveportal.controller;

import com.hr.leaveportal.model.LeaveRequest;
import com.hr.leaveportal.repository.LeaveRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "http://localhost:3000")
public class LeaveController {

    @Autowired
    private LeaveRepository leaveRepo;

    @GetMapping
    public List<LeaveRequest> fetchAllRequests() {
        return leaveRepo.findAll();
    }

    @PostMapping
    public ResponseEntity<?> applyLeave(@RequestBody LeaveRequest req) {
        if (req.getEmployeeName() == null || req.getEmployeeName().trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Employee name is required.");
        }
        if (req.getStartDate() != null && req.getEndDate() != null && req.getEndDate().isBefore(req.getStartDate())) {
            return ResponseEntity.badRequest().body("End date cannot be earlier than start date.");
        }
        req.setStatus("Pending");
        LeaveRequest saved = leaveRepo.save(req);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PutMapping("/{id}/decision")
    public ResponseEntity<?> updateDecision(@PathVariable Long id, @RequestParam String action) {
        Optional<LeaveRequest> existing = leaveRepo.findById(id);
        if (existing.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Leave request not found.");
        }
        if (!action.equalsIgnoreCase("Approved") && !action.equalsIgnoreCase("Rejected")) {
            return ResponseEntity.badRequest().body("Invalid decision status.");
        }
        LeaveRequest leave = existing.get();
        leave.setStatus(action.substring(0, 1).toUpperCase() + action.substring(1).toLowerCase());
        return ResponseEntity.ok(leaveRepo.save(leave));
    }
}
