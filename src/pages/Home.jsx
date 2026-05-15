import cars from '../data/cars'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function Home() {
  return (
    <div className='min-h-screen bg-[#050816] text-white'>

      <div className='text-center py-10'>
        <img
          src='https://res.cloudinary.com/dtijn9gbx/image/upload/v1778503173/WhatsApp_Image_2026-05-11_at_17.01.08_xro97x.jpg'
          className='w-36 h-36 rounded-full mx-auto border-4 border-blue-500 object-cover'
          alt='UB Rental Logo'
        />

        <h1 className='text-5xl font-bold mt-5'>UB RENTAL</h1>
        <p className='text-xl mt-3'>SELF DRIVE CAR RENTAL SERVICE</p>
        <p className='text-blue-400 mt-2'>Easy Booking • Affordable Price • 24/7 Service</p>

        <div className='mt-5'>
          <p>📞 9340406860</p>
          <p>📧 infoubrental@gmail.com</p>
        </div>
      </div>

      <div className='grid md:grid-cols-3 gap-6 p-6'>
        {cars.map((car) => (
          <motion.div
            whileHover={{ scale: 1.03 }}
            key={car.id}
            className='glass rounded-3xl overflow-hidden'
          >
            <img src={car.image} className='w-full h-56 object-cover' alt={car.name} />

            <div className='p-5'>
              <h2 className='text-2xl font-bold'>{car.name}</h2>

              <p className='mt-3 text-blue-400'>₹{car.price}/Day</p>
              <p>Weekly ₹{car.weekly}</p>

              <div className='mt-4 text-sm space-y-1'>
                <p>Seats : {car.seats}</p>
                <p>Fuel : {car.fuel}</p>
                <p>Transmission : {car.transmission}</p>
                <p>Deposit : ₹{car.deposit}</p>
              </div>

              <Link to={`/booking/${car.id}`}>
                <button className='w-full bg-blue-600 mt-5 py-3 rounded-xl font-bold hover:bg-blue-700'>
                  Book Now
                </button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Home
