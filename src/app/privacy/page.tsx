
export default function PrivacyPolicy() {
  return (
    <main style={{ maxWidth: 800, margin: "40px auto", padding: 24 }}>
      <h1>Privacy Policy</h1>
      <p>Last updated: October 25, 2026</p>

      <h2>Information We Process</h2>
      <p>
        Neo Lookup stores student information and placement records
        to support student lookup and placement tracking.
      </p>

      <h2>Gmail Access</h2>
      <p>
        If Gmail placement synchronization is enabled, the application
        uses Google's Gmail API with read-only permission to find
        placement selection emails and extract company names and student
        identifiers. It does not send, delete, or modify Gmail messages.
      </p>

      <h2>Use of Information</h2>
      <p>
        Information obtained through placement emails is used to
        update placement records in Neo Lookup. Email metadata may
        be stored to track which messages have been processed.
      </p>

      <h2>Data Sharing and Security</h2>
      <p>
        We do not sell personal information. Access to data is limited
        to the operation and administration of the application.
        Reasonable measures are used to protect stored information.
      </p>

      <h2>Data Retention and Contact</h2>
      <p>
        Student and placement records are retained as needed to operate
        the service. For questions about privacy or data removal,
        contact the application administrator using the contact
        information provided on the Neo Lookup website.
      </p>
    </main>
  );
}

