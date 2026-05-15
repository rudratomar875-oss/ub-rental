function Admin() {
  return (
    <div className='min-h-screen bg-[#050816] text-white p-10'>

      <h1 className='text-5xl font-bold'>UB RENTAL ADMIN PANEL</h1>

      <div className='grid md:grid-cols-3 gap-5 mt-10'>

        <div className='glass p-5 rounded-3xl'>
          <h2 className='text-2xl'>Total Bookings</h2>
          <p className='text-5xl mt-4'>0</p>
        </div>

        <div className='glass p-5 rounded-3xl'>
          <h2 className='text-2xl'>Available Cars</h2>
          <p className='text-5xl mt-4'>4</p>
        </div>

        <div className='glass p-5 rounded-3xl'>
          <h2 className='text-2xl'>Revenue</h2>
          <p className='text-5xl mt-4'>₹0</p>
        </div>
      </div>

    </div>
  )
}

export default Admin
