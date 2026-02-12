import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const BusSeats = ({ token }) => {
    const [bus, setBus] = useState(null)
    const [seats, setSeats] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)
    const [selectedSeat, setSelectedSeat] = useState(null)

    const { busId } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        const fetchBusDetails = async () => {
            try {
                const response = await axios(`https://fullstack-project-386a.onrender.com/api/buses/${busId}`)
                setBus(response.data)
                setSeats(response.data.seats || [])
            } catch (error) {
                console.log('Error in fetching details', error)
                setError('Failed to load bus details. Please try again later.')
            } finally {
                setIsLoading(false)
            }
        }
        fetchBusDetails()
    }, [busId])

    // ✅ select only (no booking here — payment page will book)
    const handleSelectSeat = (seatId) => {
        if (!token) {
            alert('Please login to book a seat')
            navigate('/login')
            return
        }
        setSelectedSeat(seatId)
    }

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-4 max-w-4xl mx-auto">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
                    <strong>Error! </strong>
                    {error}
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">

            {bus && (
                <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
                    <div className="p-6">
                        <h1 className="text-2xl font-bold text-gray-800 mb-4">{bus.bus_name}</h1>

                        <p className="text-gray-600">
                            {bus.origin} → {bus.destination}
                        </p>
                        <p className="text-gray-600">Bus: {bus.number}</p>
                        <p className="text-gray-600">Start: {bus.start_time}</p>
                        <p className="text-gray-600">Reach: {bus.reach_time}</p>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Select Your Seat</h2>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {seats.map((seat) => (
                            <button
                                key={seat.id}
                                onClick={() => !seat.is_booked && handleSelectSeat(seat.id)}
                                disabled={seat.is_booked}
                                className={`p-4 rounded-lg transition ${
                                    seat.is_booked
                                        ? 'bg-red-200 cursor-not-allowed'
                                        : selectedSeat === seat.id
                                            ? 'bg-yellow-200'
                                            : 'bg-green-200 hover:bg-green-300'
                                }`}
                            >
                                {seat.seat_number}
                            </button>
                        ))}
                    </div>

                    {/* ✅ Payment button */}
                    {selectedSeat && (
                        <button
                            onClick={() => navigate(`/payment/${busId}/${selectedSeat}`)}
                            className="mt-6 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                            Proceed to Payment
                        </button>
                    )}
                </div>
            </div>

            <button
                onClick={() => navigate('/my-bookings')}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                View Booking Details
            </button>

        </div>
    )
}

export default BusSeats
