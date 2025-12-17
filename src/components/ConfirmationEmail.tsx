interface ConfirmationEmailProps {
  fullName: string;
  registrationId: string;
}

export function ConfirmationEmail({ fullName, registrationId }: ConfirmationEmailProps) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <div style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #f59e0b 100%)', padding: '40px 20px', textAlign: 'center', borderRadius: '8px 8px 0 0' }}>
        <h1 style={{ color: 'white', margin: 0, fontSize: '32px' }}>TechSummit 2025</h1>
        <p style={{ color: 'rgba(255,255,255,0.9)', margin: '10px 0 0 0', fontSize: '18px' }}>Registration Confirmed</p>
      </div>
      
      <div style={{ background: '#ffffff', padding: '40px 30px', borderRadius: '0 0 8px 8px', border: '1px solid #e5e7eb' }}>
        <p style={{ fontSize: '18px', color: '#1f2937', marginTop: 0 }}>
          Dear {fullName},
        </p>
        
        <p style={{ fontSize: '16px', color: '#4b5563', lineHeight: '1.6' }}>
          Thank you for registering for <strong>TechSummit 2025</strong>! We're thrilled to have you join us for three days of innovation, learning, and networking.
        </p>

        <div style={{ background: '#f3f4f6', padding: '24px', borderRadius: '8px', margin: '30px 0' }}>
          <h2 style={{ color: '#7c3aed', fontSize: '20px', marginTop: 0 }}>Event Details</h2>
          
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tr>
              <td style={{ padding: '8px 0', fontSize: '15px', color: '#6b7280' }}><strong>Event Name:</strong></td>
              <td style={{ padding: '8px 0', fontSize: '15px', color: '#1f2937' }}>TechSummit 2025</td>
            </tr>
            <tr>
              <td style={{ padding: '8px 0', fontSize: '15px', color: '#6b7280' }}><strong>Date:</strong></td>
              <td style={{ padding: '8px 0', fontSize: '15px', color: '#1f2937' }}>March 15-17, 2025</td>
            </tr>
            <tr>
              <td style={{ padding: '8px 0', fontSize: '15px', color: '#6b7280' }}><strong>Time:</strong></td>
              <td style={{ padding: '8px 0', fontSize: '15px', color: '#1f2937' }}>9:00 AM - 6:00 PM (Daily)</td>
            </tr>
            <tr>
              <td style={{ padding: '8px 0', fontSize: '15px', color: '#6b7280' }}><strong>Venue:</strong></td>
              <td style={{ padding: '8px 0', fontSize: '15px', color: '#1f2937' }}>San Francisco Convention Center<br/>747 Howard St, San Francisco, CA 94103</td>
            </tr>
            <tr>
              <td style={{ padding: '8px 0', fontSize: '15px', color: '#6b7280', paddingTop: '16px' }}><strong>Registration ID:</strong></td>
              <td style={{ padding: '8px 0', fontSize: '15px', paddingTop: '16px' }}>
                <span style={{ background: '#7c3aed', color: 'white', padding: '6px 12px', borderRadius: '4px', fontWeight: 'bold' }}>
                  {registrationId}
                </span>
              </td>
            </tr>
          </table>
        </div>

        <div style={{ background: '#fef3c7', border: '2px solid #f59e0b', borderRadius: '8px', padding: '20px', margin: '30px 0' }}>
          <p style={{ margin: 0, fontSize: '15px', color: '#92400e' }}>
            <strong>📋 Important:</strong> Please save this email and bring your Registration ID to the event for check-in.
          </p>
        </div>

        <h3 style={{ color: '#1f2937', fontSize: '18px', marginTop: '30px' }}>What to Expect:</h3>
        <ul style={{ color: '#4b5563', lineHeight: '1.8', fontSize: '15px' }}>
          <li>🎤 Keynote speeches from industry leaders</li>
          <li>💡 Hands-on workshops and interactive sessions</li>
          <li>🤝 Networking opportunities with professionals</li>
          <li>🏆 Innovation Awards ceremony</li>
          <li>☕ Complimentary meals and refreshments</li>
        </ul>

        <p style={{ fontSize: '16px', color: '#4b5563', lineHeight: '1.6', marginTop: '30px' }}>
          If you have any questions, feel free to contact us at <a href="mailto:info@techsummit2025.com" style={{ color: '#7c3aed' }}>info@techsummit2025.com</a> or call us at +1 (555) 123-4567.
        </p>

        <p style={{ fontSize: '16px', color: '#4b5563', marginBottom: 0 }}>
          We look forward to seeing you at TechSummit 2025!
        </p>

        <p style={{ fontSize: '16px', color: '#4b5563' }}>
          Best regards,<br/>
          <strong>The TechSummit Team</strong>
        </p>
      </div>

      <div style={{ textAlign: 'center', padding: '20px', color: '#9ca3af', fontSize: '13px' }}>
        <p style={{ margin: '5px 0' }}>© 2025 TechSummit. All rights reserved.</p>
        <p style={{ margin: '5px 0' }}>San Francisco Convention Center, 747 Howard St, San Francisco, CA 94103</p>
      </div>
    </div>
  );
}
