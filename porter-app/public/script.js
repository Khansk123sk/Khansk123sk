document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    const vehicleOptions = document.querySelectorAll('.vehicle-option');

    // Make the entire vehicle option div clickable for better UX
    vehicleOptions.forEach(option => {
        option.addEventListener('click', () => {
            const radio = option.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true;
            }
        });
    });

    bookingForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent the default page reload on submission

        // Get the values from the form fields
        const pickupLocation = document.getElementById('pickup-location').value.trim();
        const dropLocation = document.getElementById('drop-location').value.trim();
        const selectedVehicle = document.querySelector('input[name="vehicle"]:checked');

        // Although 'required' is in HTML, it's good practice to have JS validation
        if (!pickupLocation || !dropLocation) {
            alert('Please fill in both pickup and drop-off locations.');
            return;
        }

        if (!selectedVehicle) {
            alert('Please select a vehicle type.');
            return;
        }

        const vehicleValue = selectedVehicle.value;

        // For demonstration, we'll show an alert with the booking details.
        // In a real app, this is where you'd send the data to a server.
        const confirmationMessage = `
            Booking Submitted!

            Pickup: ${pickupLocation}
            Drop-off: ${dropLocation}
            Vehicle: ${vehicleValue}

            (This is a demo. No real booking was made.)
        `;

        console.log({
            pickupLocation,
            dropLocation,
            vehicle: vehicleValue
        });

        alert(confirmationMessage);

        // Reset the form for the next booking
        bookingForm.reset();
    });
});
