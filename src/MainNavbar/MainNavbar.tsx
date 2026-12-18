
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell, faEnvelope, faHome, faUser } from '@fortawesome/free-solid-svg-icons'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Dropdown , Label , Button } from '@heroui/react'
import { useAuthContext } from '../AuthContext'


export default function MainNavbar(){
    const [navItem ,  setNavitem] = useState("Feed")
    const {pathname} = useLocation()
    const {token , removeToken , user} = useAuthContext()

    useEffect(()=>{
        setNavitem(pathname.split("/")[2])
    } , [pathname])
    return(
        <nav className="overflow-hidden py-4 bg-gray-200 border-b-1 border-gray-800/50 fixed z-99 top-0 start-0 end-0">
            <div className="xl:w-7xl mx-auto">
                <div className="flex justify-between items-center px-4 ">
                    <div className="flex items-center justify-between w-full">
                        <div className='flex items-center justify-center'>
                            <FontAwesomeIcon icon={faEnvelope} className="text-[4rem] text-blue-600" />
                            <div className="space-y-1">
                                <span className="block text-xl font-bold text-blue-800">Conan Posts</span>
                                <span className="block text-sm">Lorem, ipsum.</span>
                            </div>
                        </div>
                         {token && user != null && (
                            <>
                            <div className='flex items-center justify-center rounded-full bg-gray-300 text-center'>
                            <Link to="/Social/Feed" className={`rounded-full lg:m-1 px-4 py-2 flex items-center justify-center ${navItem == "Feed" ? "bg-white font-bold" : "text-gray-600/80"}`}>
                                <FontAwesomeIcon icon={faHome} className='mx-1'/>
                                <span className='lg:block hidden'>Feed</span>
                            </Link>
                            <Link to={`/Social/Profile/${user._id}`} className={`rounded-full lg:m-1 px-4 py-2 flex items-center justify-center ${navItem == "Profile" ? "bg-white font-bold" : "text-gray-600/80"}`}>
                                <FontAwesomeIcon icon={faUser} className='mx-1'/>
                                <span className='lg:block hidden'>Profile</span>
                            </Link>                            
                            <Link to="/Social/Notifications" className={`rounded-full lg:m-1 px-4 py-2 flex items-center justify-center ${navItem == "Notifications" ? "bg-white font-bold" : "text-gray-600/80"}`}>
                                <FontAwesomeIcon icon={faBell} className='mx-1'/>
                                <span className='lg:block hidden'>Notifications</span>
                            </Link>                         
                            </div>
                            <div className='flex items-center justify-center rounded-full bg-gray-400 text-center'> 
                                <Dropdown className='border-1 border-gray-800/59'>
                                <Button aria-label="Menu" variant="tertiary" className={"border-1 border-gray-800/59"}>{user.name}</Button>
                                <Dropdown.Popover>
                                    <Dropdown.Menu >
                                        <Dropdown.Item id="new-file" className='transition-all duration-300'>
                                            <Label>Settings</Label>
                                        </Dropdown.Item>
                                        <Dropdown.Item id="copy-link" className='transition-all duration-300'>
                                            <Label>Account Info</Label>
                                        </Dropdown.Item>
                                        <Dropdown.Item onClick={removeToken} id="edit-file" className='bg-red-200 text-white hover:bg-red-300 transition-all duration-300'>
                                            <Label >Log out</Label>
                                        </Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown.Popover>
                            </Dropdown>
                            </div>
                         </>
                         )}
                    </div>
                    
                </div>
            </div>
        </nav>
    )
}