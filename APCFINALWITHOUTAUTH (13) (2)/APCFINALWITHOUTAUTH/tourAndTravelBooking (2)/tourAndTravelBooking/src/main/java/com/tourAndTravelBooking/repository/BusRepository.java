package com.tourAndTravelBooking.repository;

import com.tourAndTravelBooking.entity.Bus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BusRepository extends JpaRepository<Bus, Long> {
    // Custom queries if needed
}
