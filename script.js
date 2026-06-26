function bookTicket() {

    let name = document.getElementById("name").value;
    let source = document.getElementById("source").value;
    let destination = document.getElementById("destination").value;
    let date = document.getElementById("date").value;
    let tickets = document.getElementById("tickets").value;

    let price = tickets * 50;

    let ticketId = "BUS" + Math.floor(Math.random() * 10000);
    let busNo = "TN58 AB1234";
    let seatNo = Math.floor(Math.random() * 40) + 1;
    let bookingTime = new Date().toLocaleString();

    document.getElementById("ticket").innerHTML = `
        <h2> Bus Ticket Booking Receipt</h2>
        <hr>

        <p><b>Ticket ID:</b> ${ticketId}</p>
        <p><b>Passenger Name:</b> ${name}</p>
        <p><b>Source:</b> ${source}</p>
        <p><b>Destination:</b> ${destination}</p>
        <p><b>Travel Date:</b> ${date}</p>
        <p><b>Number of Tickets:</b> ${tickets}</p>
        <p><b>Bus Number:</b> ${busNo}</p>
        <p><b>Seat Number:</b> ${seatNo}</p>
        <p><b>Fare Per Ticket:</b> ₹50</p>
        <p><b>Total Price:</b> ₹${price}</p>
        <p><b>Booking Time:</b> ${bookingTime}</p>

        <hr>

        <p style="color:green;">
            <b>✔ Booking Successful</b>
        </p>
        <p>Thank you for choosing our bus service. Have a safe journey!</p>
    `;
}