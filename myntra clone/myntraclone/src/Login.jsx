export default function Login() {
    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100 pt-22">
            <div className="bg-white w-96 p-6 rounded-xl shadow-lg border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                    <img src="myntralogo.png" alt="Myntra" className="w-10 h-10" />
                    <h4 className="text-xl font-bold text-gray-800">Myntra</h4>
                </div>
                <div className="mb-6">
                    <h5 className="text-lg font-semibold text-gray-700">
                        Welcome to India's Largest Online Fashion Store
                    </h5>
                    <p className="text-sm text-gray-500">Please login to your account.</p>
                </div>
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Email ID</label>
                        <input
                            type="email"
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                            placeholder="Enter your email"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-pink-500 text-white py-2 rounded-lg font-semibold hover:bg-pink-600 transition"
                    >
                        Login
                    </button>
                </form>
                <div className="mt-4 text-sm text-gray-500 text-center">
                    New to Myntra? <a href="/signup" className="text-pink-500 font-medium hover:underline">Create an account</a>
                </div>
            </div>
        </div>
    );
}
