// In-memory store for demo purposes.
// In production, replace with a real database (MongoDB, PostgreSQL, etc.)
let appointments = [
  {
    id: "APT-001",
    name: "Emily Rodriguez",
    phone: "+1 (555) 123-4567",
    email: "emily.r@email.com",
    service: "Teeth Whitening",
    date: "Mon, Mar 31",
    time: "10:00 AM",
    status: "confirmed",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "APT-002",
    name: "James Wilson",
    phone: "+1 (555) 987-6543",
    email: "jwilson@email.com",
    service: "General Check-up",
    date: "Mon, Mar 31",
    time: "11:30 AM",
    status: "confirmed",
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: "APT-003",
    name: "Aisha Patel",
    phone: "+1 (555) 456-7890",
    email: "aisha.p@email.com",
    service: "Orthodontics / Braces",
    date: "Tue, Apr 1",
    time: "2:00 PM",
    status: "pending",
    createdAt: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    id: "APT-004",
    name: "Robert Kim",
    phone: "+1 (555) 321-0987",
    email: "rkim@email.com",
    service: "Root Canal Treatment",
    date: "Tue, Apr 1",
    time: "3:30 PM",
    status: "completed",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

let nextId = 5;

export function getAppointments() {
  return appointments;
}

export function addAppointment(data) {
  const appointment = {
    id: `APT-${String(nextId++).padStart(3, "0")}`,
    name: data.name,
    phone: data.phone,
    email: data.email,
    service: data.service,
    date: data.date,
    time: data.time,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    isNew: true, // flag for real-time notification
  };
  appointments.unshift(appointment);

  // ========================================================================
  // AUTOMATION INTEGRATION POINT
  // ========================================================================
  // In production, trigger your Make.com / Zapier webhook here:
  //
  // await fetch('https://hook.make.com/YOUR_WEBHOOK_ID', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     patient_name: appointment.name,
  //     patient_phone: appointment.phone,
  //     patient_email: appointment.email,
  //     service: appointment.service,
  //     date: appointment.date,
  //     time: appointment.time,
  //     clinic_address: '123 Dental Ave, Suite 100',
  //   }),
  // });
  //
  // The Make.com/Zapier scenario would then:
  // 1. Send SMS via Twilio
  // 2. Send WhatsApp via Twilio/WhatsApp Business API
  // 3. Send confirmation email via SendGrid/Gmail
  // 4. Update Google Sheets/CRM
  // ========================================================================

  return appointment;
}

export function updateAppointmentStatus(id, status) {
  const apt = appointments.find((a) => a.id === id);
  if (apt) {
    apt.status = status;
    return apt;
  }
  return null;
}
