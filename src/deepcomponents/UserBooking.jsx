import React, { useEffect, useState } from 'react';

const animationStyles = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-up { animation: fadeUp 0.45s ease-out both; }
  @media (prefers-reduced-motion: reduce) {
    .fade-up { animation: none; }
  }
`;

const UserBookings = ({ token, userId }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token || !userId) return;

    fetch(`https://fullstack-project-386a.onrender.com/api/user/${userId}/bookings/`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch bookings');
        }
        return res.json();
      })
      .then((data) => {
        console.log('Bookings Data:', data);
        setBookings(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [token, userId]);

  if (loading) return <p className="py-12 text-center text-emerald-800 font-medium animate-pulse">Loading bookings...</p>;
  if (error) return <p className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg">Error: {error}</p>;

  return (
    <div className="mt-6">
      <style>{animationStyles}</style>
      <h2 className="text-2xl font-extrabold text-gray-900 mb-4">Your Bookings</h2>
      {bookings.length === 0 ? (
        <div className="fade-up text-center py-12 bg-emerald-50 rounded-2xl">
          <div className="text-4xl mb-2" aria-hidden="true">🎫</div>
          <p className="text-gray-600">No bookings found.</p>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {bookings.map((booking, index) => (
            <li key={booking.id} className="fade-up" style={{ animationDelay: `${Math.min(index, 8) * 0.07}s` }}>
              <div className="h-full bg-white border border-emerald-100 border-l-8 border-l-emerald-600 p-5 rounded-xl shadow-sm space-y-1 text-gray-600 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-lg text-gray-900">
                  <strong>Bus:</strong>{' '}
                  {booking.bus
                    ? `${booking.bus.bus_name} (${booking.bus.number})`
                    : 'N/A'}
                </p>
                <p><strong>Origin:</strong> {booking.origin || 'N/A'}</p>
                <p><strong>Destination:</strong> {booking.destination || 'N/A'}</p>
                <p><strong>Price:</strong> ₹{booking.price || 'N/A'}</p>
                <p><strong>Seat Number:</strong> {booking.seat ? booking.seat.seat_number : 'N/A'}</p>
                <p className="pt-2 mt-2 border-t border-dashed border-emerald-200 text-sm">
                  <strong>Booked At:</strong> {new Date(booking.booking_time).toLocaleString()}
                </p>

                {/* <button
                  className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
                  onClick={() => console.log(`Proceeding to payment for booking ${booking.id}`)}
                >
                  Proceed to Payment
                </button> */}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserBookings;