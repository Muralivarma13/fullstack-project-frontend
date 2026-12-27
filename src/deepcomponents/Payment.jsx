import axios from 'axios'
import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const animationStyles = `
    @keyframes fadeUp {
        from { opacity: 0; transform: translateY(16px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes drive {
        0% { left: -15%; }
        100% { left: 100%; }
    }
    .fade-up { animation: fadeUp 0.45s ease-out both; }
    .drive { animation: drive 1.4s linear infinite; }
    @media (prefers-reduced-motion: reduce) {
        .fade-up, .drive { animation: none; }
    }
`

const Payment = ({ token }) => {
    const { busId, seatId } = useParams()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const handlePayment = async () => {
        setLoading(true)

        try {
            // fake delay
            await new Promise(r => setTimeout(r, 1500))

            await axios.post(
                'https://fullstack-project-386a.onrender.com/api/booking/',
                { seat: seatId },
                {
                    headers: {
                        Authorization: `Token ${token}`,
                    },
                }
            )

            alert('Payment Successful & Seat Booked')
            navigate('/my-bookings')

        } catch (error) {
            alert(error.response?.data?.error || 'Booking failed')
        }

        setLoading(false)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-emerald-50 px-4 py-12">
            <style>{animationStyles}</style>
            <div className="fade-up max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden text-center">
                <div className="bg-emerald-800 px-8 py-8">
                    <div className="text-4xl mb-2" aria-hidden="true">🎫</div>
                    <h2 className="text-2xl font-extrabold text-white">Payment Simulation</h2>
                </div>

                <div className="p-8">
                    {/* Ticket details */}
                    <div className="border-2 border-dashed border-emerald-300 rounded-xl p-4 mb-6 space-y-2">
                        <p className="flex justify-between text-gray-600">Bus ID: <span className="font-bold text-gray-900">{busId}</span></p>
                        <p className="flex justify-between text-gray-600">Seat ID: <span className="font-bold text-gray-900">{seatId}</span></p>
                    </div>

                    {loading && (
                        <div className="relative h-10 mb-6 overflow-hidden border-b-4 border-dashed border-emerald-300" aria-hidden="true">
                            <span className="drive absolute bottom-0 text-3xl">
                                <span className="inline-block" style={{ transform: 'scaleX(-1)' }}>🚌</span>
                            </span>
                        </div>
                    )}

                    <button
                        onClick={handlePayment}
                        disabled={loading}
                        className="w-full py-3 px-6 font-bold rounded-lg text-white bg-emerald-700 cursor-pointer transition hover:bg-emerald-800 hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Processing..." : "Pay Now"}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Payment