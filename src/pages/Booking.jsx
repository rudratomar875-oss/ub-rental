import { useParams } from 'react-router-dom'
import cars from '../data/cars'
import QRCode from 'qrcode.react'
import { useState } from 'react'

function Booking() {

  const { id } = useParams()
  const car = cars.find((item) => item.id == id)

  const [bookingType, setBookingType] = useState('day')
  const [paymentType, setPaymentType] = useState('advance')

  const amount = bookingType === 'weekly'
    ? car.weekly
    : car.price

  const advanceAmount = Math.floor(amount * 0.3)

  const finalAmount = paymentType === 'full'
    ? amount
    : advanceAmount

  const upiLink = `upi://pay?pa=Vyapar.172721120888@hdfcbank&pn=UB RENTAL&am=${finalAmount}&cu=INR`

  return (
    <div className='min-h-screen bg-[#050816] text-white p-6'>

      <div className='max-w-6xl mx-auto grid md:grid-cols-2 gap-10'>

        <div>
          <img src={car.image} className='rounded-3xl' alt={car.name} />

          <h1 className='text-4xl font-bold mt-5'>{car.name}</h1>
        </div>

        <div className='glass p-6 rounded-3xl'>

          <h2 className='text-3xl font-bold mb-5'>Booking Form</h2>

          <input placeholder='Full Name' className='w-full p-3 rounded-xl bg-black mb-4 text-white' />

          <input placeholder='Phone Number' className='w-full p-3 rounded-xl bg-black mb-4 text-white' />

          <input placeholder='Email Address' className='w-full p-3 rounded-xl bg-black mb-4 text-white' />

          <div className='grid grid-cols-2 gap-4'>
            <input type='date' className='p-3 rounded-xl bg-black text-white' />
            <input type='time' className='p-3 rounded-xl bg-black text-white' />
          </div>

          <div className='mt-5'>
            <label>Booking Type</label>

            <select
              className='w-full p-3 rounded-xl bg-black mt-2 text-white'
              onChange={(e) => setBookingType(e.target.value)}
            >
              <option value='day'>Day</option>
              <option value='weekly'>Weekly</option>
            </select>
          </div>

          {
            car.type !== 'bike' && (
              <div className='mt-5'>
                <label>Payment Type</label>

                <select
                  className='w-full p-3 rounded-xl bg-black mt-2 text-white'
                  onChange={(e) => setPaymentType(e.target.value)}
                >
                  <option value='advance'>Advance Payment (30%)</option>
                  <option value='full'>Full Payment</option>
                </select>
              </div>
            )
          }

          {
            car.type === 'bike' && (
              <div className='mt-5'>
                <p className='text-red-400'>Two Wheeler Requires Full Payment</p>
              </div>
            )
          }

          <div className='mt-6'>
            <p className='text-2xl font-bold'>Pay ₹{finalAmount}</p>
          </div>

          <div className='bg-white p-5 rounded-3xl mt-6 flex justify-center'>
            <QRCode value={upiLink} size={220} />
          </div>

          <a
            href={upiLink}
            className='block text-center bg-green-600 py-4 rounded-2xl mt-6 font-bold hover:bg-green-700'
          >
            Pay with UPI
          </a>

          <div className='mt-5'>
            <label>Upload Payment Screenshot</label>
            <input type='file' className='w-full mt-3 text-white' />
          </div>

          <div className='mt-5'>
            <input
              placeholder='Enter UTR Number'
              className='w-full p-3 rounded-xl bg-black text-white'
            />
          </div>

          <button className='w-full bg-blue-600 py-4 rounded-2xl mt-6 font-bold hover:bg-blue-700'>
            Confirm Booking
          </button>

        </div>
      </div>
    </div>
  )
}

export default Booking
