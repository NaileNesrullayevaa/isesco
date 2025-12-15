import React, { useState } from 'react'
import './header.scss'
import { Link } from 'react-router-dom'
import logo from '../../assets/photos/logo.svg'
import { IoMenuOutline } from "react-icons/io5";
import { IoCloseOutline } from "react-icons/io5";
import Popbox from '../pop-box/Popbox';
import img1 from '../../assets/photos/img1.png'
import img2 from '../../assets/photos/img2.png'
import img3 from '../../assets/photos/img3.png'
import img4 from '../../assets/photos/img4.png'
import img5 from '../../assets/photos/img5.png'
import img6 from '../../assets/photos/img6.png'
import img7 from '../../assets/photos/img7.png'
import img8 from '../../assets/photos/img8.png'
import img9 from '../../assets/photos/img9.png'
import img10 from '../../assets/photos/img10.png'
import img11 from '../../assets/photos/img11.png'
import img12 from '../../assets/photos/img12.png'
import img13 from '../../assets/photos/img13.png'
import img14 from '../../assets/photos/img14.png'
import img15 from '../../assets/photos/img15.png'
import img16 from '../../assets/photos/img16.png'
import img17 from '../../assets/photos/img17.png'
import img18 from '../../assets/photos/img18.png'
import img19 from '../../assets/photos/img19.png'
import img20 from '../../assets/photos/img20.png'
const Header = () => {
  const [menu, setMenu] = useState(false)
  const [showBox, setShowBox] = useState(null)
  const popUpData = {
    nav1: {
      title: 'We bring people and nations together through education, culture and science.',
      images: [
        {
          title: 'Haqqında',
          image: img1
        },
        {
          title: 'Tərkibi',
          image: img2
        },
        {
          title: 'ICESCO ilə əməkdaşlıq',
          image: img3
        }
      
      ],
      columnCount: 3
    },
    nav2: {
      title: 'We bring people and nations together through education, culture and science.',
      images: [
        {
          title: 'Mədəniyyət',
          image: img4
        },
        {
          title: 'Gənclər və İdman',
          image: img5
        },
        {
          title: 'Elm və Təhsil',
          image: img6
        },
        {
          title: 'Kommunikasiya və Texnologiyalar',
          image: img7
        }
        
      ],
      columnCount: 4
    },
    nav3: {
      title: 'We bring people and nations together through education, culture and science.',
      images: [
        {
          title: 'Regional ofis',
          image: img8
        },
        {
          title: 'Mədəniyyət paytaxtı',
          image: img9
        },
        {
          title: 'Dünya İrs Siyahısı',
          image: img10
        },
        {
          title: 'Proqramlar',
          image: img11
        },
        {
          title: 'Layihələr',
          image: img12
        },
        {
          title: 'Tədbirlər',
          image: img13
        },
      ],
      columnCount: 3
    },
    nav4: {
      title: 'We bring people and nations together through education, culture and science.',
      images: [
        {
          title: 'Xəbərlər',
          image: img14
        },
        {
          title: 'Elanlar',
          image: img15
        },
        {
          title: 'Foto qalereya',
          image: img16
        },
        {
          title: 'Video qalereya',
          image: img17
        }
      
      ],
      columnCount: 4
    },
    nav5: {
      title: 'We bring people and nations together through education, culture and science.',
      images: [
        {
          title: 'Kitablar',
          image: img18
        },
        {
          title: 'Hesabatlar',
          image: img19
        },
        {
          title: 'Sənədlər',
          image: img20
        },
      
      
      ],
      columnCount: 3
    }

  }
  const handleClickNav = (key) => {
    setShowBox(prev => prev === key ? null : key)
  }

  return (
    <div>
      {
        menu == false && <header className={`header ${showBox == true ? 'open' : ''}`}>
          <div className="content">
            <div className="logo-box">
              <img src={logo} alt="" />
            </div>
            <ul>
              <li onClick={() => handleClickNav('nav1')}><Link className={`${showBox == 'nav1' ? 'active' : ''}`} to=''>Milli komissiya</Link></li>
              <li onClick={() => handleClickNav('nav2')}><Link className={`${showBox == 'nav2' ? 'active' : ''}`} to=''>Sektorlar</Link></li>
              <li onClick={() => handleClickNav('nav3')}><Link className={`${showBox == 'nav3' ? 'active' : ''}`} to=''>Fealiyyet ve emakdasliq</Link></li>
              <li onClick={() => handleClickNav('nav4')}><Link className={`${showBox == 'nav4' ? 'active' : ''}`} to=''>Media</Link></li>
              <li onClick={() => handleClickNav('nav5')}><Link className={`${showBox == 'nav5' ? 'active' : ''}`} to=''>Nesrler</Link></li>
              <li><Link onClick={() => handleClickNav(null)} to=''>Elaqe</Link></li>
            </ul>
            <div className='icon' >
              <IoMenuOutline onClick={() => setMenu(true)} />
            </div>
          </div>
          {showBox && <Popbox data={popUpData[showBox]} />}
        </header>
      }
      <div className={`mobile ${menu == true ? 'active' : ''}`}>
        <div className="top-box">
          <div className="logo-box">
            <img src={logo} alt="" />
          </div>
          <div className={`icon close ${menu == true ? 'rotated' : ''}`}>
            <IoCloseOutline onClick={() => setMenu(false)} />
          </div>
        </div>
        <ul>
          <li><Link to='' onClick={() =>{handleClickNav('nav1');setMenu(false)}}>Milli komissiya</Link></li>
          <li><Link to='' onClick={() =>{handleClickNav('nav2');setMenu(false)}}>Sektorlar</Link></li>
          <li><Link to='' onClick={() =>{handleClickNav('nav3');setMenu(false)}}>Fealiyyet ve emakdasliq</Link></li>
          <li><Link to='' onClick={() =>{handleClickNav('nav4');setMenu(false)}}>Media</Link></li>
          <li><Link to='' onClick={() =>{handleClickNav('nav5');setMenu(false)}}>Nesrler</Link></li>
          <li><Link to='' onClick={() =>{handleClickNav(null);setMenu(false)}}>Elaqe</Link></li>
        </ul>
      </div>
    </div>
  )
}
export default Header