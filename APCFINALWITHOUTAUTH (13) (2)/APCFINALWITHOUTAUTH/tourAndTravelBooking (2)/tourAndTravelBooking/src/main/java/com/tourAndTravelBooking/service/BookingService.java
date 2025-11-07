package com.tourAndTravelBooking.service;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import com.tourAndTravelBooking.entity.*;
import com.tourAndTravelBooking.repository.*;
@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final HotelRepository hotelRepository;
    private final FlightRepository flightRepository;
    private final BusRepository busRepository;

    public BookingService(BookingRepository bookingRepository,
                          HotelRepository hotelRepository,
                          FlightRepository flightRepository,
                          BusRepository busRepository) {
        this.bookingRepository = bookingRepository;
        this.hotelRepository = hotelRepository;
        this.flightRepository = flightRepository;
        this.busRepository = busRepository;
    }

    // Create booking (reduce inventory)
    public Booking createBooking(Booking booking) {
        if (booking.getBookingType().equalsIgnoreCase("HOTEL")) {
            Optional<Hotel> hotelOpt = hotelRepository.findById(booking.getBookingReferenceId());
            if (hotelOpt.isPresent() && hotelOpt.get().getAvailableRooms() >= booking.getNumberOfRooms()) {
                Hotel hotel = hotelOpt.get();
                hotel.setAvailableRooms(hotel.getAvailableRooms() - booking.getNumberOfRooms());
                hotelRepository.save(hotel);
            } else {
                throw new RuntimeException("Not enough hotel rooms available");
            }
        } else if (booking.getBookingType().equalsIgnoreCase("FLIGHT")) {
            Optional<Flight> flightOpt = flightRepository.findById(booking.getBookingReferenceId());
            if (flightOpt.isPresent() && flightOpt.get().getSeatsAvailable() >= booking.getNumberOfSeats()) {
                Flight flight = flightOpt.get();
                flight.setSeatsAvailable(flight.getSeatsAvailable() - booking.getNumberOfSeats());
                flightRepository.save(flight);
            } else {
                throw new RuntimeException("Not enough flight seats available");
            }
        } else if (booking.getBookingType().equalsIgnoreCase("BUS")) {
            Optional<Bus> busOpt = busRepository.findById(booking.getBookingReferenceId());
            if (busOpt.isPresent() && busOpt.get().getSeatsAvailable() >= booking.getNumberOfSeats()) {
                Bus bus = busOpt.get();
                bus.setSeatsAvailable(bus.getSeatsAvailable() - booking.getNumberOfSeats());
                busRepository.save(bus);
            } else {
                throw new RuntimeException("Not enough bus seats available");
            }
        }
        return bookingRepository.save(booking);
    }

    // Update booking (for now simple replace)
    public Booking updateBooking(Long bookingId, Booking updatedBooking) {
        return bookingRepository.findById(bookingId).map(existing -> {
            existing.setBookingType(updatedBooking.getBookingType());
            existing.setBookingReferenceId(updatedBooking.getBookingReferenceId());
            existing.setNumberOfSeats(updatedBooking.getNumberOfSeats());
            existing.setNumberOfRooms(updatedBooking.getNumberOfRooms());
            return bookingRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Booking not found"));
    }

    // Delete booking (restore inventory)
    public void deleteBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getBookingType().equalsIgnoreCase("HOTEL")) {
            hotelRepository.findById(booking.getBookingReferenceId()).ifPresent(hotel -> {
                hotel.setAvailableRooms(hotel.getAvailableRooms() + booking.getNumberOfRooms());
                hotelRepository.save(hotel);
            });
        } else if (booking.getBookingType().equalsIgnoreCase("FLIGHT")) {
            flightRepository.findById(booking.getBookingReferenceId()).ifPresent(flight -> {
                flight.setSeatsAvailable(flight.getSeatsAvailable() + booking.getNumberOfSeats());
                flightRepository.save(flight);
            });
        } else if (booking.getBookingType().equalsIgnoreCase("BUS")) {
            busRepository.findById(booking.getBookingReferenceId()).ifPresent(bus -> {
                bus.setSeatsAvailable(bus.getSeatsAvailable() + booking.getNumberOfSeats());
                busRepository.save(bus);
            });
        }

        bookingRepository.deleteById(bookingId);
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }
}
