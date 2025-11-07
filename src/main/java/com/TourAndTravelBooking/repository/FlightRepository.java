package com.TourAndTravelBooking.repository;

import com.TourAndTravelBooking.entity.Flight;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FlightRepository extends JpaRepository<Flight, Long> {}

