import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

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
    .route-bus { left: 0; transition: left 0.9s ease-in-out; }
    .group:hover .route-bus, .group:focus-within .route-bus { left: calc(100% - 1.5rem); }
    @media (prefers-reduced-motion: reduce) {
        .fade-up, .drive { animation: none; }
        .route-bus { transition: none; }
    }
`

const BusList = ({token}) => {
    const [buses, setBuses] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [filterOrigin, setFilterOrigin] = useState('')
    const [filterDestination, setFilterDestination] = useState('')

    const navigate = useNavigate()

    useEffect(() => {
        const fetchBuses = async () => {
            try {
                const response = await axios.get("https://fullstack-project-386a.onrender.com/api/buses/")
                setBuses(response.data)
            } catch (error) {
                console.log('error in fetching buses', error)
                setError('Failed to load buses. Please try again later.')
            } finally {
                setIsLoading(false)
            }
        }
        fetchBuses()
    }, [])

    const handleViewSeats = (id) => {
        navigate(`/bus/${id}`)
    }

    const filteredBuses = buses.filter(bus => {
        const matchesSearch = bus.bus_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             bus.number.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesOrigin = filterOrigin ? bus.origin.toLowerCase() === filterOrigin.toLowerCase() : true
        const matchesDestination = filterDestination ? bus.destination.toLowerCase() === filterDestination.toLowerCase() : true
        return matchesSearch && matchesOrigin && matchesDestination
    })

    const uniqueOrigins = [...new Set(buses.map(bus => bus.origin))]
    const uniqueDestinations = [...new Set(buses.map(bus => bus.destination))]

    const inputClass = "w-full cursor-pointer px-4 py-2.5 bg-gray-50 text-gray-800 border border-gray-200 rounded-lg transition focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"

    if (isLoading) {
        return (
            <div className="flex flex-col justify-center items-center min-h-screen bg-emerald-50" role="status">
                <style>{animationStyles}</style>
                <div className="relative w-56 h-10 overflow-hidden border-b-4 border-dashed border-emerald-300">
                    <span className="drive absolute bottom-0 text-3xl" aria-hidden="true"><span className="inline-block" style={{ transform: 'scaleX(-1)' }}>🚌</span></span>
                </div>
                <p className="mt-4 text-emerald-800 font-medium">Loading buses...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-4 max-w-4xl mx-auto">
                <style>{animationStyles}</style>
                <div className="fade-up bg-red-50 border-l-4 border-red-500 text-red-700 px-5 py-4 rounded-lg shadow" role="alert">
                    <strong className="font-bold">Error! </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-emerald-50">
            <style>{animationStyles}</style>
            <div className="container mx-auto px-4 py-8">
                {/* <div className="">
                    <img src="/assets/Green Bus.png" alt="" />
                </div> */}
                <div className="fade-up bg-emerald-800 rounded-2xl px-6 pt-10 pb-16 text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-white">Available Buses</h1>
                    <p className="mt-2 text-emerald-100">Pick your route and reserve your seat</p>
                </div>

                {/* Filters */}
                <div className="fade-up relative -mt-8 mx-2 md:mx-6 bg-white p-5 rounded-xl shadow-lg mb-8" style={{ animationDelay: '0.1s' }}>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                            <input
                                type="text"
                                placeholder="Search buses..."
                                className={`${inputClass} !cursor-text`}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                            <select
                                className={inputClass}
                                value={filterOrigin}
                                onChange={(e) => setFilterOrigin(e.target.value)}
                            >
                                <option value="">All Origins</option>
                                {uniqueOrigins.map(origin => (
                                    <option key={origin} value={origin}>{origin}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                            <select
                                className={inputClass}
                                value={filterDestination}
                                onChange={(e) => setFilterDestination(e.target.value)}
                            >
                                <option value="">All Destinations</option>
                                {uniqueDestinations.map(destination => (
                                    <option key={destination} value={destination}>{destination}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={() => {
                                    setSearchTerm('')
                                    setFilterOrigin('')
                                    setFilterDestination('')
                                }}
                                className="w-full cursor-pointer border border-emerald-700 text-emerald-800 hover:bg-emerald-50 font-bold py-2.5 px-4 rounded-lg transition active:scale-95"
                            >
                                Clear Filters
                            </button>
                        </div>
                    </div>
                </div>

                {filteredBuses.length === 0 ? (
                    <div className="fade-up text-center py-16">
                        <div className="text-5xl mb-3" aria-hidden="true">🚏</div>
                        <h3 className="text-lg font-semibold text-gray-900">No buses found</h3>
                        <p className="mt-2 text-sm text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredBuses.map((bus, index) => (
                            <div key={bus.id} className="fade-up" style={{ animationDelay: `${Math.min(index, 8) * 0.07}s` }}>
                                <div onClick={() => handleViewSeats(bus.id)} className="group cursor-pointer h-full flex flex-col bg-white rounded-2xl border border-emerald-100 shadow-sm p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-emerald-400">
                                    <div className="flex justify-between items-start gap-3">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">{bus.bus_name}</h2>
                                            <p className="text-sm text-gray-500">Bus No: {bus.number}</p>
                                        </div>
                                        <span className="flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                            Available
                                        </span>
                                    </div>

                                    {/* Route line: the bus drives across on hover */}
                                    <div className="mt-6">
                                        <div className="relative h-7 mx-1" aria-hidden="true">
                                            <div className="absolute inset-x-0 bottom-1 border-t-2 border-dashed border-emerald-300"></div>
                                            <span className="route-bus absolute bottom-1 text-xl" style={{ lineHeight: 1 }}>
                                                <span className="inline-block" style={{ transform: 'scaleX(-1)' }}>🚌</span>
                                            </span>
                                        </div>
                                        <div className="flex justify-between gap-4 mt-2">
                                            <div>
                                                <p className="font-semibold text-gray-800">{bus.origin}</p>
                                                <p className="text-sm text-gray-500">Depart: {bus.start_time}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-gray-800">{bus.destination}</p>
                                                <p className="text-sm text-gray-500">Arrive: {bus.reach_time}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-auto pt-6">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleViewSeats(bus.id)
                                            }}
                                            className="w-full cursor-pointer bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 px-4 rounded-lg transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                                        >
                                            View Seats & Book
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default BusList