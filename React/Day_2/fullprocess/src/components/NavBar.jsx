import logo from '../assets/react.svg'
const NavBar = () => {
  return (<>

    <div className='flex justify-between items-center p-4 bg-blue-800'>

        <div>
            <img src={logo} alt="Logo"></img>
        </div>
        <div className='flex gap-4 text-white'>
            <a href='/' >Home</a>
            <a href='/box'>Box</a>
            <a href='/productdata'>ProductData</a>

        </div>

    </div>
  </>
  )
}

export default NavBar
