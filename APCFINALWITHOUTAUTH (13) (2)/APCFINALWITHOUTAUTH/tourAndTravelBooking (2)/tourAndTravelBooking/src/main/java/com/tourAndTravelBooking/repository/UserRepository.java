package com.tourAndTravelBooking.repository;

import com.tourAndTravelBooking.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    User findByUsernameAndPassword(String username, String password);
    // Removed role-based finders due to migration to Set<Role> roles
    Optional<User> findByUsername(String username);
}
