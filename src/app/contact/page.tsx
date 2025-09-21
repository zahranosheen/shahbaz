export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Contact Us</h1>

      <p className="text-lg text-gray-700 mb-6 text-center max-w-xl">
        Have questions? We’d love to hear from you. Get in touch with us through
        the following contact details:
      </p>

      {/* ✅ Contact Info */}
      <div className="bg-white shadow-md rounded-lg p-6 text-center">
        <p className="text-lg text-gray-800 mb-2">
          📞 Phone: <span className="font-semibold">+92 300 1234567</span>
        </p>
        <p className="text-lg text-gray-800 mb-2">
          📧 Email: <span className="font-semibold">info@mobileworld.com</span>
        </p>
        <p className="text-lg text-gray-800">
          🏢 Address: Main Market, Lahore, Pakistan
        </p>
      </div>
    </div>
  );
}
