package com.tourAndTravelBooking.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "bookings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;              // who made the booking

    private String bookingType;       // HOTEL / FLIGHT / BUS

    private Long bookingReferenceId;  // refers to Hotel/Flight/Bus id

    private int numberOfSeats;        // for flight/bus
    private int numberOfRooms;        // for hotel

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public String getBookingType() { return bookingType; }
    public void setBookingType(String bookingType) { this.bookingType = bookingType; }
    public Long getBookingReferenceId() { return bookingReferenceId; }
    public void setBookingReferenceId(Long bookingReferenceId) { this.bookingReferenceId = bookingReferenceId; }
    public int getNumberOfSeats() { return numberOfSeats; }
    public void setNumberOfSeats(int numberOfSeats) { this.numberOfSeats = numberOfSeats; }
    public int getNumberOfRooms() { return numberOfRooms; }
    public void setNumberOfRooms(int numberOfRooms) { this.numberOfRooms = numberOfRooms; }
}
