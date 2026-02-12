import axios from 'axios'
import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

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
        <div className="container mx-auto px-4 py-20 text-center">
            <h2 className="text-2xl font-bold mb-4">Payment Simulation</h2>

            <p className="mb-2">Bus ID: {busId}</p>
            <p className="mb-6">Seat ID: {seatId}</p>

            <button
                onClick={handlePayment}
                disabled={loading}
                className="px-6 py-3 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
                {loading ? "Processing..." : "Pay Now"}
            </button>
        </div>
    )
}

export default Payment
