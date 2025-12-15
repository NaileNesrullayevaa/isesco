import React from 'react'
import './footer.scss'
import main from '../../assets/photos/main.svg'
import contact1 from '../../assets/photos/contact1.svg'
import contact2 from '../../assets/photos/contact2.svg'
import contact3 from '../../assets/photos/contact3.svg'
import { Link } from 'react-router-dom'
const Footer = () => {
    return (
        <>
            <footer className='footer'>
                <div className="content">
                    <div className="left-box">
                        <img src={main} alt="" />
                    </div>
                    <div className="right-box">
                        <ul>
                            <li><Link>Milli komissiya</Link></li>
                            <li><Link>Sektorlar</Link></li>
                            <li><Link>Fealiyyet ve emekdasliq</Link></li>
                            <li><Link>Media</Link></li>
                            <li><Link>Nesrler</Link></li>
                            <li><Link>Elaqe</Link></li>
                        </ul>
                        <div className="contact">
                            <img src={contact1} alt="" />
                            <img src={contact2} alt="" />
                            <img src={contact3} alt="" />
                        </div>
                    </div>
                </div>
            </footer>
            <div className="right">
                <p>All Rights Reserved</p>
                <span>2025</span>
            </div>
        </>

    )
}

export default Footer