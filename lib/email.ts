import nodemailer from 'nodemailer';

interface AppointmentDetails {
  patientName: string;
  patientEmail: string;
  patientPhone?: string;
  patientMessage?: string;
  serviceName: string;
  appointmentDate: string;
  appointmentTime: string;
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_EMAIL,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// Email for Patient
// Email for Patient - UPDATED WITH PAYMENT MESSAGE
async function sendPatientConfirmation(details: AppointmentDetails): Promise<boolean> {
  try {
    const mailOptions = {
      from: process.env.GMAIL_EMAIL,
      to: details.patientEmail,
      subject: `Appointment Confirmation - Tayyab Children & Family Care Clinic`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #2563eb; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
            .content { background: #f9fafb; padding: 20px; }
            .details { background: white; padding: 20px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #2563eb; }
            .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px; }
            .important { color: #dc2626; font-weight: bold; }
            .payment { background: #fffbeb; padding: 15px; border-radius: 5px; border: 2px solid #f59e0b; margin: 15px 0; text-align: center; }
            .message-box { background: #f0f9ff; padding: 15px; border-radius: 5px; border-left: 4px solid #38bdf8; margin: 10px 0; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>✅ Appointment Confirmed</h1>
          </div>
          
          <div class="content">
            <p>Dear <strong>${details.patientName}</strong>,</p>
            <p>Your appointment has been successfully confirmed at Tayyab Children & Family Care Clinic.</p>
            
            <div class="details">
              <h3>📅 Your Appointment Details:</h3>
              <p><strong>Service:</strong> ${details.serviceName}</p>
              <p><strong>Date:</strong> ${details.appointmentDate}</p>
              <p><strong>Time:</strong> ${details.appointmentTime}</p>
              ${details.patientPhone ? `<p><strong>Your Phone:</strong> ${details.patientPhone}</p>` : ''}
            </div>


            ${details.patientMessage ? `
            <div class="message-box">
              <h3>📝 Your Message:</h3>
              <p><em>"${details.patientMessage}"</em></p>
            </div>
            ` : ''}
            
            <div class="details">
              <h3>🏥 Clinic Information:</h3>
              <p><strong>Doctor:</strong> Dr. Muhammad Tayyab</p>
              <p><strong>Phone:</strong> 0304-4895859</p>
              <p><strong>Address:</strong> Shop # 18 Main Boulevard, Block D New Lahore City Society, Lahore</p>
              <p><strong>Hours:</strong> 6PM - 10PM (Monday to Saturday)</p>
            </div>
            
            <p class="important">⏰ Please arrive 15 minutes before your scheduled appointment time.</p>
            <p class="important">💊 Bring any previous medical reports or prescriptions with you.</p>
            
            <p>If you need to reschedule or cancel, please contact us at least 24 hours in advance.</p>
            
            <!-- PAYMENT MESSAGE ADDED HERE -->
            <div class="payment">
              <h3>💳 Payment Information</h3>
              <p class="important">Appointment Booking Fee: <strong>Rs. 450</strong></p>
              <p>Please pay the fee when you visit the clinic for your appointment.</p>
              <p>Payment methods: Cash, Credit/Debit Card, EasyPaisa, JazzCash</p>
            </div>

          </div>
          
          <div class="footer">
            <p>Very Important Note: Please show your appointment letter you received through email at reception</p>
            <br>
            <p>Best regards,<br><strong>Tayyab Children & Family Care Clinic</strong></p>
            <p>📞 0304-4895859 | 🏢 Shop # 18 Main Boulevard, Block D New Lahore City Society, Lahore</p>
            <br><p>Powered by DigiNexus Lab www.diginexuslab.com \n for any digital solution contact us</p>
          </div>
        </body>
        </html>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log("[v0] ✅ Patient confirmation email sent to:", details.patientEmail);
    return true;

  } catch (error) {
    console.error("[v0] ❌ Patient email failed:", error);
    return false;
  }
}

// Email for Doctor
async function sendDoctorNotification(details: AppointmentDetails): Promise<boolean> {
  try {
    const mailOptions = {
      from: process.env.GMAIL_EMAIL,
      to: "drmuhammadtayyab47@gmail.com",
      subject: `📋 New Appointment: ${details.patientName} - ${details.appointmentDate} at ${details.appointmentTime}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #10b981; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
            .content { background: #f9fafb; padding: 20px; }
            .details { background: white; padding: 20px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #10b981; }
            .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px; }
            .urgent { background: #fef3c7; padding: 15px; border-radius: 5px; border: 1px solid #f59e0b; }
            .message-box { background: #f0f9ff; padding: 15px; border-radius: 5px; border-left: 4px solid #38bdf8; margin: 10px 0; }
            .contact-info { background: #ecfdf5; padding: 15px; border-radius: 5px; border-left: 4px solid #10b981; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>📋 New Appointment Booked</h1>
          </div>
          
          <div class="content">
            <p>Dear <strong>Dr. Muhammad Tayyab</strong>,</p>
            <p>A new appointment has been booked through your online booking system.</p>
            
            <div class="contact-info">
              <h3>👨‍💼 Patient Contact Information:</h3>
              <p><strong>Name:</strong> ${details.patientName}</p>
              <p><strong>Email:</strong> ${details.patientEmail}</p>
              ${details.patientPhone ? `<p><strong>Phone:</strong> ${details.patientPhone}</p>` : '<p><strong>Phone:</strong> Not provided</p>'}
            </div>
            
            <div class="details">
              <h3>📅 Appointment Details:</h3>
              <p><strong>Service:</strong> ${details.serviceName}</p>
              <p><strong>Date:</strong> ${details.appointmentDate}</p>
              <p><strong>Time:</strong> ${details.appointmentTime}</p>
            </div>

            ${details.patientMessage ? `
            <div class="message-box">
              <h3>💬 Patient Message:</h3>
              <p><em>"${details.patientMessage}"</em></p>
            </div>
            ` : ''}
            
            <div class="urgent">
              <h3>⏰ Appointment Reminder:</h3>
              <p>This appointment is scheduled for <strong>${details.appointmentDate} at ${details.appointmentTime}</strong>.</p>
              <p>Please ensure your calendar is updated accordingly.</p>
            </div>
            
            <div class="details">
              <h3>📞 Contact Patient:</h3>
              <p><strong>Email:</strong> ${details.patientEmail}</p>
              ${details.patientPhone ? `<p><strong>Phone:</strong> ${details.patientPhone}</p>` : '<p><strong>Phone:</strong> Not provided</p>'}
            </div>
          </div>
          
          <div class="footer">
            <p>Automated notification from<br><strong>Tayyab Children & Family Care Clinic Booking System</strong></p>
            <p>📅 This appointment has been automatically added to your booking system</p>
            <br><p>Powered by DigiNexus Lab www.diginexuslab.com \n for any digital solution contact us</p>
          </div>
        </body>
        </html>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log("[v0] ✅ Doctor notification email sent to: drmuhammadtayyab47@gmail.com");
    return true;

  } catch (error) {
    console.error("[v0] ❌ Doctor email failed:", error);
    return false;
  }
}

// Main function that sends both emails
export async function sendAppointmentConfirmation(details: AppointmentDetails): Promise<boolean> {
  try {
    console.log("[v0] Sending appointment emails...");
    console.log("To Patient:", details.patientEmail);
    console.log("To Doctor:", "drmuhammadtayyab47@gmail.com");
    if (details.patientPhone) console.log("Patient Phone:", details.patientPhone);
    if (details.patientMessage) console.log("Patient Message:", details.patientMessage);

    // Send both emails in parallel
    const [patientResult, doctorResult] = await Promise.allSettled([
      sendPatientConfirmation(details),
      sendDoctorNotification(details)
    ]);

    const patientSuccess = patientResult.status === 'fulfilled' && patientResult.value;
    const doctorSuccess = doctorResult.status === 'fulfilled' && doctorResult.value;

    if (patientSuccess && doctorSuccess) {
      console.log("[v0] ✅ Both emails sent successfully!");
      return true;
    } else {
      console.log("[v0] ⚠️ Some emails failed, but appointment was created");
      return true; // Still return true since appointment was created
    }

  } catch (error) {
    console.error("[v0] ❌ Email sending error:", error);
    return false;
  }
}