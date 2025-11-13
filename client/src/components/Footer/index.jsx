import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">TM</div>
                            <h3 className="text-xl font-semibold text-white">Technical Mickey</h3>
                        </div>
                        <p className="text-gray-400">
                            Building powerful learning experiences for developers around the world.
                        </p>
                    </div>


                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white">Home</a></li>
                            <li><a href="#" className="hover:text-white">Courses</a></li>
                            <li><a href="#" className="hover:text-white">Blog</a></li>
                            <li><a href="#" className="hover:text-white">About</a></li>
                        </ul>
                    </div>


                    {/* Resources */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Resources</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white">Help Center</a></li>
                            <li><a href="#" className="hover:text-white">Documentation</a></li>
                            <li><a href="#" className="hover:text-white">Support</a></li>
                            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                        </ul>
                    </div>


                    {/* Social Icons */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Follow Us</h3>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-white">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69A4.28 4.28 0 0021.86 4a8.59 8.59 0 01-2.72 1.05A4.26 4.26 0 0015.5 3c-2.37 0-4.29 1.98-4.29 4.42 0 .35.03.7.1 1.03C7.47 8.3 4.27 6.61 2.11 3.88c-.38.68-.6 1.48-.6 2.32 0 1.6.78 3.02 1.98 3.85-.71-.02-1.38-.22-1.97-.54v.05c0 2.24 1.53 4.11 3.56 4.53-.37.1-.76.16-1.16.16-.28 0-.56-.03-.82-.09.56 1.83 2.2 3.17 4.15 3.21A8.56 8.56 0 012 19.54a12.09 12.09 0 006.56 2c7.87 0 12.18-6.7 12.18-12.51l-.01-.57A8.8 8.8 0 0024 5.1a8.3 8.3 0 01-2.54.72z" /></svg>
                            </a>
                            <a href="#" className="hover:text-white">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.04c-5.5 0-9.96 4.46-9.96 9.96 0 4.41 2.86 8.15 6.84 9.48.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.61-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.63.07-.62.07-.62 1 .07 1.53 1.04 1.53 1.04.9 1.54 2.36 1.1 2.94.84.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.13-4.55-5 0-1.1.39-2 1.03-2.71-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.03A9.38 9.38 0 0112 6.8c.85.01 1.71.11 2.52.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.41.21 2.45.1 2.71.64.71 1.03 1.61 1.03 2.71 0 3.88-2.34 4.74-4.57 5 .36.32.69.94.69 1.91 0 1.38-.01 2.49-.01 2.83 0 .26.18.58.69.48a10.03 10.03 0 006.84-9.48c0-5.5-4.46-9.96-9.96-9.96z" /></svg>
                            </a>
                            <a href="#" className="hover:text-white">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.6 3H4.4A1.4 1.4 0 003 4.4v15.2A1.4 1.4 0 004.4 21h8.2v-6.6h-2.2V12h2.2V9.94c0-2.2 1.3-3.44 3.32-3.44.96 0 1.96.17 1.96.17v2.16h-1.1c-1.09 0-1.43.68-1.43 1.38V12h2.56l-.41 2.4h-2.15V21h4.22A1.4 1.4 0 0021 19.6V4.4A1.4 1.4 0 0019.6 3" /></svg>
                            </a>
                        </div>
                    </div>
                </div>



                <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
                    © {new Date().getFullYear()} Technical Mickey. All rights reserved.
                </div>
            </div>
        </footer>
    )
}

export default Footer