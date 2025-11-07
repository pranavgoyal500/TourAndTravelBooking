package com.tourAndTravelBooking.controller;

import com.tourAndTravelBooking.entity.Bus;
import com.tourAndTravelBooking.entity.Flight;
import com.tourAndTravelBooking.entity.Hotel;
import com.tourAndTravelBooking.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

   
    @GetMapping("/buses")
    public List<Bus> getAllBuses() {
        return userService.getAllBuses();
    }

    @GetMapping("/flights")
    public List<Flight> getAllFlights() {
        return userService.getAllFlights();
    }

    @GetMapping("/hotels")
    public List<Hotel> getAllHotels() {
        return userService.getAllHotels();
    }
}
