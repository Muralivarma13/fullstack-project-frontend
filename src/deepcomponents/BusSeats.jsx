import axios from 'axios'
import React, { useState, useEffect } from 'react'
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
    @keyframes pop {
        0% { transform: scale(1); }
        50% { transform: scale(1.12); }
        100% { transform: scale(1); }
    }
    .fade-up { animation: fadeUp 0.45s ease-out both; }
    .drive { animation: drive 1.4s linear infinite; }
    .pop { animation: pop 0.3s ease-out; }
    @media (prefers-reduced-motion: reduce) {
        .fade-up, .drive, .pop { animation: none; }
    }
`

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
            <div className="flex flex-col justify-center items-center min-h-screen bg-emerald-50" role="status">
                <style>{animationStyles}</style>
                <div className="relative w-56 h-10 overflow-hidden border-b-4 border-dashed border-emerald-300">
                    <span className="drive absolute bottom-0 text-3xl" aria-hidden="true"><span className="inline-block" style={{ transform: 'scaleX(-1)' }}>🚌</span></span>
                </div>
                <p className="mt-4 text-emerald-800 font-medium">Loading seats...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-4 max-w-4xl mx-auto">
                <style>{animationStyles}</style>
                <div className="fade-up bg-red-50 border-l-4 border-red-500 text-red-700 px-5 py-4 rounded-lg shadow" role="alert">
                    <strong>Error! </strong>
                    {error}
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-emerald-50">
            <style>{animationStyles}</style>
            <div className="container mx-auto max-w-4xl px-4 py-8">

                {bus && (
                    <div className="fade-up bg-emerald-800 text-white rounded-2xl p-6 mb-6">
                        <h1 className="text-2xl md:text-3xl font-extrabold">{bus.bus_name}</h1>
                        <p className="text-emerald-100">Bus: {bus.number}</p>

                        <div className="mt-5 flex items-center gap-4">
                            <div>
                                <p className="font-semibold text-lg">{bus.origin}</p>
                                <p className="text-sm text-emerald-100">Start: {bus.start_time}</p>
                            </div>
                            <div className="flex-1 border-t-2 border-dashed border-emerald-400"></div>
                            <div className="text-right">
                                <p className="font-semibold text-lg">{bus.destination}</p>
                                <p className="text-sm text-emerald-100">Reach: {bus.reach_time}</p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="fade-up bg-white rounded-2xl shadow-lg p-6" style={{ animationDelay: '0.1s' }}>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Select Your Seat</h2>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
                        <span className="flex items-center gap-2"><span className="w-4 h-4 rounded border-2 border-emerald-500 bg-emerald-50"></span>Available</span>
                        <span className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-amber-400"></span>Selected</span>
                        <span className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-gray-300"></span>Booked</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {seats.map((seat) => (
                            <button
                                key={seat.id}
                                onClick={() => !seat.is_booked && handleSelectSeat(seat.id)}
                                disabled={seat.is_booked}
                                aria-pressed={selectedSeat === seat.id}
                                className={`p-4 rounded-t-2xl rounded-b-md border-2 border-b-8 font-bold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 ${
                                    seat.is_booked
                                        ? 'bg-gray-200 border-gray-300 text-gray-400 line-through cursor-not-allowed'
                                        : selectedSeat === seat.id
                                            ? 'cursor-pointer pop bg-amber-300 border-amber-500 text-amber-900'
                                            : 'cursor-pointer bg-emerald-50 border-emerald-500 text-emerald-800 hover:bg-emerald-100 hover:-translate-y-1 active:scale-95'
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
                            className="fade-up cursor-pointer mt-8 w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 px-4 rounded-lg transition active:scale-95"
                        >
                            Proceed to Payment
                        </button>
                    )}
                </div>

                <button
                    onClick={() => navigate('/my-bookings')}
                    className="mt-4 cursor-pointer w-full sm:w-auto border border-emerald-700 text-emerald-800 hover:bg-white font-bold py-2.5 px-4 rounded-lg transition active:scale-95"
                >
                    View Booking Details
                </button>

            </div>
        </div>
    )
}

export default BusSeats