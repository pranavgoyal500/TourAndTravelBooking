package com.TourAndTravelBooking.repository;



import com.TourAndTravelBooking.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    // You can add custom queries if needed, e.g.:
    User findByEmail(String email);
}
