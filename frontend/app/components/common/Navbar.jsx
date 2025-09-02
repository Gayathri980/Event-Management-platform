
'use client';


import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faSignInAlt, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';

export default function Navbar({ user, setUser }) {
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/login'; // redirect after logout
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50  flex justify-between items-center m-0 p-0 mt-2.5 ">
      <div className="flex  justify-items-center">
        <Link href="/" className="text-purple-700 text-2xl font-bold font-serif mr-auto">
        <span className='text-amber-500'>§ </span> ETERNIA <span className='text-orange-500 font-bold font-small'>EVENTS</span>
        </Link>
        {/* <Link href="/">
         <img src="/images/crls8.png" 
        alt="logo"
        className='flex ml-6 h-10w-auto' />
        </ Link> */}
        <ul className="flex ml-96 space-x-4 mt-1">
          <li>
            <Link href="/" className=" text-fuchsia-50 text-lg font-mono  hover:text-black hover:bg-white  border-2-white rounded-md p-3">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className=" text-fuchsia-50 text-lgfont-mono  hover:text-black hover:bg-white  border-2-white rounded-md p-3">
            
              About
            </Link>
          </li>
        
          <li>
            <Link href="/WorkGallery" className=" text-fuchsia-50 text-lg font-mono  hover:text-black hover:bg-white  border-2-white rounded-md p-3">
              
              WorkGallery
            </Link>
          </li>
          
          <li>
            <Link href="/contact" className=" text-fuchsia-50 text-lg font-mono  hover:text-black hover:bg-white  border-2-white rounded-md p-3">
              
              Contact
            </Link>
          </li>
          {user && (
            <>
              <li>
                <Link href="/events" className=" text-fuchsia-50 text-lg font-mono  hover:text-black hover:bg-white  border-2-white rounded-md p-3">
              
                  Events
                </Link>
              </li>
              <li>
                <Link href="/booking" className=" text-fuchsia-50 text-lg font-mono  hover:text-black hover:bg-white  border-2-white rounded-md p-3">
            
                  Booking
                </Link>
              </li>
            </>
          )}
           
        </ul>
      </div>

      <div>
        {user ? (
          <div className="flex items-center space-x-4">
            <button onClick={handleLogout} className="text-lg text-gray-800 hover:text-red-600">
              <span className="fas fa-sign-out-alt mr-1"></span> LogOut
            </button>
            <span className="text-pink-600 font-bold text-lg">{user}</span>
          </div>
        ) : (
          <div className="flex items-center space-x-4">
            <Link href="/register" className="text-lg text-fuchsia-50 font-mono   hover:text-black hover:bg-white  border-2-white rounded-md p-3">
              {/* <span className=" mr-1"></span> <singup className="h-5 w-5" />Sign Up */}<FontAwesomeIcon icon={faUser} className="mr-1 " /><span className="text-sm">Signup</span>
            </Link>
            <Link href="/login" className="text-lg text-fuchsia-50 font-mono   hover:text-black hover:bg-white  border-2-white rounded-md p-3">
              <FontAwesomeIcon icon={faSignInAlt} className="h-4 w-4 ml-1 " /><span className="text-sm">Login</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
