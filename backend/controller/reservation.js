import ErrorHandler from '../error/error.js';
import { Reservation } from "../models/reservationSchema.js";

export const sendReservation = async (req, res, next) => {
    const { firstName, lastName, email, phone, date, time } = req.body;

    // Log incoming request
    console.log("Reservation request received:", { firstName, lastName, email, phone, date, time });

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !date || !time) {
        console.log("Validation failed: Missing required fields");
        return next(new ErrorHandler("Please fill the full reservation form!", 400));
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        console.log("Validation failed: Invalid email format");
        return next(new ErrorHandler("Please enter a valid email address!", 400));
    }

    // Validate phone number (basic validation - at least 10 digits)
    const phoneRegex = /^\d{10,}$/;
    if (!phoneRegex.test(phone.toString().replace(/\D/g, ''))) {
        console.log("Validation failed: Invalid phone number format");
        return next(new ErrorHandler("Please enter a valid phone number (at least 10 digits)!", 400));
    }

    // Validate date is not in the past
    const currentDate = new Date();
    const reservationDate = new Date(date);
    if (reservationDate < currentDate) {
        console.log("Validation failed: Date is in the past");
        return next(new ErrorHandler("Please select a future date for your reservation!", 400));
    }

    try {
        const reservation = await Reservation.create({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.toString().replace(/\D/g, ''),
            date,
            time,
        });

        console.log("Reservation created successfully:", reservation._id);

        res.status(200).json({
            success: true,
            message: "Reservation Sent Successfully!",
            reservationId: reservation._id
        });

    } catch (error) {
        console.error("Reservation creation error:", error);

        if (error.name === "ValidationError") {
            const validationErrors = Object.values(error.errors).map(
                (err) => err.message
            );
            return next(new ErrorHandler(validationErrors.join(", "), 400));
        }

        if (error.code === 11000) {
            console.log("Duplicate reservation attempt detected");
            return next(new ErrorHandler("A reservation with these details already exists!", 409));
        }

        return next(new ErrorHandler("An unexpected error occurred while processing your reservation. Please try again.", 500));
    }
};
