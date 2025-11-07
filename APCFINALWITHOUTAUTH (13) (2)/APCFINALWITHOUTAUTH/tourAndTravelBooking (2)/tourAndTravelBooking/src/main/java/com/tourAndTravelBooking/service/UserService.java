package com.tourAndTravelBooking.service;

import com.tourAndTravelBooking.entity.Bus;
import com.tourAndTravelBooking.entity.Flight;
import com.tourAndTravelBooking.entity.Hotel;

import com.tourAndTravelBooking.repository.BusRepository;
import com.tourAndTravelBooking.repository.FlightRepository;
import com.tourAndTravelBooking.repository.HotelRepository;


import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {


    private final BusRepository busRepository;
    private final FlightRepository flightRepository;
    private final HotelRepository hotelRepository;


    public UserService( BusRepository busRepository, FlightRepository flightRepository, HotelRepository hotelRepository) {

        this.busRepository = busRepository;
        this.flightRepository = flightRepository;
        this.hotelRepository = hotelRepository;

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
}
