package com.tourAndTravelBooking.controller;

import com.tourAndTravelBooking.entity.Bus;
import com.tourAndTravelBooking.entity.Flight;
import com.tourAndTravelBooking.entity.Hotel;
import com.tourAndTravelBooking.entity.User;
import org.springframework.http.ResponseEntity;
import com.tourAndTravelBooking.service.AdminService;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

   

    @PostMapping("/addHotel/{adminId}")
    public Hotel addHotel(@PathVariable Long adminId, @RequestBody Hotel hotel) {
        return adminService.addHotel(adminId, hotel);
    }
    @PutMapping("/updateHotel/{adminId}/{hotelId}")
    public Hotel updateHotel(@PathVariable Long adminId, @PathVariable Long hotelId, @RequestBody Hotel hotel) {
        return adminService.updateHotel(adminId, hotelId, hotel);
    }
    @DeleteMapping("/deleteHotel/{adminId}/{hotelId}")
    public String deleteHotel(@PathVariable Long adminId, @PathVariable Long hotelId) {
        adminService.deleteHotel(adminId, hotelId);
        return "✅ Hotel deleted successfully";
    }

    @PostMapping("/addFlight/{adminId}")
    public Flight addFlight(@PathVariable Long adminId, @RequestBody Flight flight) {
        return adminService.addFlight(adminId, flight);
    }
    @PutMapping("/updateFlight/{adminId}/{flightId}")
    public Flight updateFlight(@PathVariable Long adminId, @PathVariable Long flightId, @RequestBody Flight flight) {
        return adminService.updateFlight(adminId, flightId, flight);
    }
    @DeleteMapping("/deleteFlight/{adminId}/{flightId}")
    public String deleteFlight(@PathVariable Long adminId, @PathVariable Long flightId) {
        adminService.deleteFlight(adminId, flightId);
        return "✅ Flight deleted successfully";
    }

    @PostMapping("/addBus/{adminId}")
    public Bus addBus(@PathVariable Long adminId, @RequestBody Bus bus) {
        return adminService.addBus(adminId, bus);
    }
    @PutMapping("/updateBus/{adminId}/{busId}")
    public Bus updateBus(@PathVariable Long adminId, @PathVariable Long busId, @RequestBody Bus bus) {
        return adminService.updateBus(adminId, busId, bus);
    }
    @DeleteMapping("/deleteBus/{adminId}/{busId}")
    public String deleteBus(@PathVariable Long adminId, @PathVariable Long busId) {
        adminService.deleteBus(adminId, busId);
        return "✅ Bus deleted successfully";
    }

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return adminService.getAllUsers();
    }

    @GetMapping("/buses")
    public List<Bus> getAllBuses() {
        return adminService.getAllBuses();
    }

    @GetMapping("/flights")
    public List<Flight> getAllFlights() {
        return adminService.getAllFlights();
    }

    @GetMapping("/hotels")
    public List<Hotel> getAllHotels() {
        return adminService.getAllHotels();
    }

    @PutMapping("/users/{userId}/grant-admin")
    public ResponseEntity<Void> grantAdmin(@PathVariable Long userId) {
        adminService.grantAdmin(userId);
        return ResponseEntity.noContent().build();
    }
}
