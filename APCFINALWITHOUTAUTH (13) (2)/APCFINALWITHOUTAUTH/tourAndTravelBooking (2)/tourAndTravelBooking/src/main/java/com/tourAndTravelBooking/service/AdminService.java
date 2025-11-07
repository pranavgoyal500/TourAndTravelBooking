package com.tourAndTravelBooking.service;

import com.tourAndTravelBooking.entity.Flight;
import com.tourAndTravelBooking.entity.Hotel;
import com.tourAndTravelBooking.entity.User;
import com.tourAndTravelBooking.entity.Bus;
import com.tourAndTravelBooking.repository.BusRepository;
import com.tourAndTravelBooking.repository.FlightRepository;
import com.tourAndTravelBooking.repository.HotelRepository;
import com.tourAndTravelBooking.repository.UserRepository;
import com.tourAndTravelBooking.types.Role;

import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class AdminService {
    private final HotelRepository hotelRepository;
    private final FlightRepository flightRepository;
    private final BusRepository busRepository;
    private final UserRepository userRepository;


    public AdminService(HotelRepository hotelRepository,
                        FlightRepository flightRepository,
                        BusRepository busRepository,
                        UserRepository userRepository) {
        this.hotelRepository = hotelRepository;
        this.flightRepository = flightRepository;
        this.busRepository = busRepository;
        this.userRepository = userRepository;

    }

    private void checkAdmin(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (!user.getRoles().contains(Role.ADMIN)) {
            throw new RuntimeException("Access denied: admin role required");
        }
    }

    public Hotel addHotel(Long adminId, Hotel hotel) {
        checkAdmin(adminId);
        return hotelRepository.save(hotel);
    }

    public Flight addFlight(Long adminId, Flight flight) {
        checkAdmin(adminId);
        return flightRepository.save(flight);
    }

    public Bus addBus(Long adminId, Bus bus) {
        checkAdmin(adminId);
        return busRepository.save(bus);
    }

    public Hotel updateHotel(Long adminId, Long hotelId, Hotel updated) {
        checkAdmin(adminId);
        return hotelRepository.findById(hotelId).map(existing -> {
            existing.setName(updated.getName());
            existing.setLocation(updated.getLocation());
            existing.setAvailableRooms(updated.getAvailableRooms());
            return hotelRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Hotel not found"));
    }

    public void deleteHotel(Long adminId, Long hotelId) {
        checkAdmin(adminId);
        if (!hotelRepository.existsById(hotelId)) {
            throw new RuntimeException("Hotel not found");
        }
        hotelRepository.deleteById(hotelId);
    }

    public Flight updateFlight(Long adminId, Long flightId, Flight updated) {
        checkAdmin(adminId);
        return flightRepository.findById(flightId).map(existing -> {
            existing.setAirline(updated.getAirline());
            existing.setSource(updated.getSource());
            existing.setDestination(updated.getDestination());
            existing.setDepartureTime(updated.getDepartureTime());
            existing.setArrivalTime(updated.getArrivalTime());
            existing.setSeatsAvailable(updated.getSeatsAvailable());
            return flightRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Flight not found"));
    }

    public void deleteFlight(Long adminId, Long flightId) {
        checkAdmin(adminId);
        if (!flightRepository.existsById(flightId)) {
            throw new RuntimeException("Flight not found");
        }
        flightRepository.deleteById(flightId);
    }

    public Bus updateBus(Long adminId, Long busId, Bus updated) {
        checkAdmin(adminId);
        return busRepository.findById(busId).map(existing -> {
            existing.setOperator(updated.getOperator());
            existing.setSource(updated.getSource());
            existing.setDestination(updated.getDestination());
            existing.setDepartureTime(updated.getDepartureTime());
            existing.setArrivalTime(updated.getArrivalTime());
            existing.setSeatsAvailable(updated.getSeatsAvailable());
            return busRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Bus not found"));
    }

    public void deleteBus(Long adminId, Long busId) {
        checkAdmin(adminId);
        if (!busRepository.existsById(busId)) {
            throw new RuntimeException("Bus not found");
        }
        busRepository.deleteById(busId);
    }


    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public List<Bus> getAllBuses() {
        return busRepository.findAll();
    }

    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    public void grantAdmin(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.getRoles().add(com.tourAndTravelBooking.types.Role.ADMIN);
        userRepository.save(user);
    }
}
