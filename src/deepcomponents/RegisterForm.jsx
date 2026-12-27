import React, { useState } from 'react'
import axios from 'axios'

const animationStyles = `
    @keyframes fadeUp {
        from { opacity: 0; transform: translateY(16px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .fade-up { animation: fadeUp 0.45s ease-out both; }
    @media (prefers-reduced-motion: reduce) {
        .fade-up { animation: none; }
    }
`

const RegisterForm = () => {
    const [form, setForm] = useState({
        username: '', email: '', password: ''
    })
    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        try {
            await axios.post('https://fullstack-project-386a.onrender.com/api/register/', form);
            setMessage('Registration successful! You can now login.')
            setForm({ username: '', email: '', password: '' })
        } catch (error) {
            setMessage("Registration failed: " + (error.response?.data?.username || error.response?.data?.email || error.message))
        } finally {
            setIsLoading(false)
        }
    }

    const inputClass = "mt-1 block w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg transition focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"

    return (
        <div className="min-h-screen flex items-center justify-center bg-emerald-50 py-12 px-4">
            <style>{animationStyles}</style>
            <div className="fade-up max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-emerald-800 px-8 py-8 text-center">
                    <div className="text-4xl mb-2" aria-hidden="true">🚌</div>
                    <h2 className="text-2xl font-extrabold text-white">
                        Create a new account
                    </h2>
                </div>
                <form className="p-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 cursor-pointer">
                                Username
                            </label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                required
                                className={inputClass}
                                value={form.username}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 cursor-pointer">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className={inputClass}
                                value={form.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 cursor-pointer">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className={inputClass}
                                value={form.password}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {message && (
                        <div role="alert" className={`fade-up rounded-lg border-l-4 p-4 ${message.includes('successful') ? 'bg-green-50 border-green-500 text-green-800' : 'bg-red-50 border-red-500 text-red-800'}`}>
                            <p className="text-sm">{message}</p>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex justify-center py-3 px-4 font-bold rounded-lg text-white bg-emerald-700 cursor-pointer transition hover:bg-emerald-800 hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                </svg>
                                Registering...
                            </>
                        ) : 'Register'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default RegisterForm