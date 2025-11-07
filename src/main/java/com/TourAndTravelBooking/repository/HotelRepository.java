package com.TourAndTravelBooking.repository;

import com.TourAndTravelBooking.entity.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HotelRepository extends JpaRepository<Hotel, Long> {}

