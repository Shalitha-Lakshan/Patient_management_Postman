const express = require('express');
const app = express();

app.use(express.json());

// In-memory storage (no DB for lab)
let patients = [];
let appointments = [];

/* ===============================
   PATIENT DATA MANAGEMENT
=================================*/

// Add new patient
app.post('/patients', (req, res) => {
    const patient = req.body;
    patients.push(patient);
    res.json({ message: "Patient added successfully", patient });
});

// a) Automatically update age every year
app.put('/patients/update-ages', (req, res) => {
    patients = patients.map(p => {
        return { ...p, age: p.age + 1 };
    });

    res.json({ message: "All patient ages updated automatically", patients });
});

// b) Address change request
app.put('/patients/:id/address', (req, res) => {
    const { id } = req.params;
    const { newAddress } = req.body;

    const patient = patients.find(p => p.patientId === id);

    if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
    }

    patient.address = newAddress;
    res.json({ message: "Address updated successfully", patient });
});


/* ===============================
   APPOINTMENT MANAGEMENT
=================================*/

// Add appointment
app.post('/appointments', (req, res) => {
    const appointment = req.body;
    appointments.push(appointment);
    res.json({ message: "Appointment booked", appointment });
});

// a) Check doctor availability
app.post('/appointments/check-availability', (req, res) => {
    const { doctorName, date, time } = req.body;

    const exists = appointments.find(a =>
        a.doctorName === doctorName &&
        a.date === date &&
        a.time === time
    );

    if (exists) {
        return res.json({ available: false, message: "Doctor not available" });
    }

    res.json({ available: true, message: "Doctor available" });
});

// b) Cancel appointment
app.delete('/appointments/:patientId', (req, res) => {
    const { patientId } = req.params;

    const index = appointments.findIndex(a => a.patientId === patientId);

    if (index === -1) {
        return res.status(404).json({ message: "Appointment not found" });
    }

    appointments.splice(index, 1);

    res.json({ message: "Appointment cancelled successfully" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});