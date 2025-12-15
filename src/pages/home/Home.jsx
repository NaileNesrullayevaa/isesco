import React, { useEffect, useState } from 'react'
import './home.scss'
import hero from '../../assets/photos/hero.png'
import Popbox from '../../components/pop-box/Popbox'
import news1 from '../../assets/photos/news1.png'
import news2 from '../../assets/photos/news2.png'
import news3 from '../../assets/photos/news3.png'
import news4 from '../../assets/photos/news4.png'
import comission1 from '../../assets/photos/comission1.png'
import comission2 from '../../assets/photos/comission2.png'
import comission3 from '../../assets/photos/comission3.png'
import culture1 from '../../assets/photos/culture1.png'
import culture2 from '../../assets/photos/culture2.png'
import culture3 from '../../assets/photos/culture3.png'
import event1 from '../../assets/photos/event1.png'
import event2 from '../../assets/photos/event2.png'
import event3 from '../../assets/photos/event3.png'
import event4 from '../../assets/photos/event4.png'
import culture_1 from '../../assets/photos/culture_1.png'
import culture_2 from '../../assets/photos/culture_2.png'
import culture_3 from '../../assets/photos/culture_3.png'
import culture_4 from '../../assets/photos/culture_4.png'
import culture_5 from '../../assets/photos/culture_5.png'
import culture_6 from '../../assets/photos/culture_6.png'
import culture_7 from '../../assets/photos/culture_7.png'
import culture_8 from '../../assets/photos/culture_8.png'
import culture_9 from '../../assets/photos/culture_9.png'
import culture_10 from '../../assets/photos/culture_10.png'
import culture_11 from '../../assets/photos/culture_11.png'
import culture_12 from '../../assets/photos/culture_12.png'
import logo1 from '../../assets/photos/logo1.png'
import logo2 from '../../assets/photos/logo2.png'
import logo3 from '../../assets/photos/logo3.png'
import logo4 from '../../assets/photos/logo4.png'
import logo5 from '../../assets/photos/logo5.png'
import logo6 from '../../assets/photos/logo6.png'
import logo7 from '../../assets/photos/logo7.png'
import logo8 from '../../assets/photos/logo8.png'
import logo9 from '../../assets/photos/logo9.png'
import logo10 from '../../assets/photos/logo10.png'
import logo11 from '../../assets/photos/logo11.png'
import back from '../../assets/photos/back.png'
import { Link } from 'react-router-dom'
const Home = () => {
  const [currentText, setCurrentText] = useState("");
  const [text, setText] = useState("Intangable Cultural Heritage");
  const [currentTextTwo, setCurrentTextTwo] = useState("");
  const [textTwo, setTextTwo] = useState("Intangable cultural heritage includes the practices,knowledge,and expressions that communities recognize as part of their cultural identity,along with associated objects and spaces. It's a global wealth of cultural traditions and practices, which UNESCO is dedicated to safeguard for future generations.");
  const [index, setIndex] = useState(0);
  const [indexTwo, setIndexTwo] = useState(0);

  const speed = 100
  const speedd = 50
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText(prev => prev + text[index]);
      setIndex(prev => prev + 1);
    }, speed);

    if (index === text.length) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [index, text, speed]);

  useEffect(() => {
    const intervall = setInterval(() => {
      setCurrentTextTwo(prev => prev + textTwo[indexTwo]);
      setIndexTwo(prev => prev + 1);
    }, speedd);

    if (indexTwo === textTwo.length) {
      clearInterval(intervall);
    }

    return () => clearInterval(intervall);
  }, [indexTwo, textTwo, speedd]);
  return (
    <div className='home'>
      <section className="hero">
        <img src={hero} alt="" />
        <div className="text-box">
          <h2>{currentText}</h2>
          <p>{currentTextTwo}</p>
          <Link>Get In Touch</Link>
        </div>
      </section>
      <section className="news">
        <div className="container">
          <h2>Latest news</h2>
          <hr />
          <div className="boxes">
            <div className="box">
              <div className="img-box">
                <img src={news1} alt="" />
              </div>
              <p>See the new way scientists say they can extract drinking water from the air</p>
            </div>
            <div className="box">
              <div className="img-box">
                <img src={news2} alt="" />
              </div>
              <p>See the new way scientists say they can extract drinking </p>
            </div>
            <div className="box">
              <div className="img-box">
                <img src={news3} alt="" />
              </div>
              <p>See the new way scientists say they can extract drinking </p>
            </div>
            <div className="box">
              <div className="img-box">
                <img src={news4} alt="" />
              </div>
              <p>See the new way scientists say they can extract drinking </p>
            </div>
          </div>
        </div>
      </section>
      <section className="comission">
        <div className="container">
          <div className="text-box">
            <h2>Milli Komissiya haqqında qısa məlumat</h2>
            <p>İslam Dünyası Təhsil, Elm və Mədəniyyət Təşkilatının (ICESCO) Nizamnaməsinin 14-cü maddəsinə əsasən, Təşkilat üzv dövlətlərin təhsil, elm və mədəniyyət sahəsində fəaliyyət göstərən nazirlik və qurumları ilə əməkdaşlıq əlaqələrinin möhkəmləndirilməsi məqsədilə Təhsil, Elm və Mədəniyyət üzrə Milli Komissiyalarla münasibətlərin qurulmasına çalışmalıdır. <br /><br />

              Bu səbəbdən ICESCO üzrə Azərbaycan Respublikasının Milli Komissiyasının yaradılması üçün lazımi addımlar atılmış və Azərbaycan Respublikasının Prezidenti cənab İlham Əliyevin 14 yanvar 2016-cı il tarixli Sərəncamına uyğun olaraq, ICESCO üzrə Azərbaycan Respublikasının Milli Komissiyası yaradılmışdır.</p>
          </div>
          <div className="imgs-box">
            <div className="left">
              <div className="img-box">
                <img className='c' src={comission1} alt="" />
              </div>
            </div>
            <div className="right">
              <div className="img-box-1">
                <img className='a' src={comission2} alt="" />
              </div>
              <div className="img-box-2">
                <img className='b' src={comission3} alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <section className="culture">
          <h2>İslam Dünyası İrs Siyahısına daxil edilmiş maddi mədəni irs sərvətlərimiz</h2>
          <div className="boxes">
            <div className="box">
              <img src={culture1} alt="" />
              <div className="title">
                <p>Qobustan Qayaüstü Rəsmləri</p>
              </div>
            </div>
            <div className="box">
              <img src={culture2} alt="" />
              <div className="title">
                <p>Şəkinin Tarixi Mərkəzi və Xan Sarayı</p>
              </div>
            </div>
            <div className="box">
              <img src={culture3} alt="" />
              <div className="title">
                <p>İçərişəhər (Qız Qalası və Şirvanşahlar Saray Kompleksi)</p>
              </div>
            </div>
          </div>
        </section>
        <section className="event">
          <h2>Son fəaliyyətlər və tədbirlər</h2>
          <hr />
          <div className="boxes">
            <div className="box">
              <img src={event1} alt="" />
              {/* <p>UNESCO's action in the Gaza Strip / Palestine</p> */}
            </div>
            <div className="box">
              <img src={event2} alt="" />
              <p>UNESCO's action in the Gaza Strip / Palestine</p>
            </div>
            <div className="box">
              <img src={event3} alt="" />
              <p>UNESCO's action in the Gaza Strip / Palestine</p>
            </div>
            <div className="box">
              <img src={event4} alt="" />
              <p>UNESCO's action in the Gaza Strip / Palestine</p>
            </div>
          </div>
        </section>
      </div>
      <section className="unculture">
        <div className="content">
          <h2>İslam Dünyası İrs Siyahısına daxil edilmiş qeyri-maddi mədəni irs sərvətlərimiz</h2>
          <div className="boxes">
            <div className="box">
              <img src={culture_1} alt="" />
              <div className="text">
                <p>Nar Bayramı</p>
              </div>
            </div>
            <div className="box">
              <img src={culture_2} alt="" />
              <div className="text">
                <p>Miniatür Sənəti</p>
              </div>
            </div>
            <div className="box">
              <img src={culture_3} alt="" />
              <div className="text">
                <p>Azərbaycan muğamı</p>
              </div>
            </div>
            <div className="box">
              <img src={culture_4} alt="" />
              <div className="text">
                <p>Azərbaycan aşıq sənəti</p>
              </div>

            </div>
            <div className="box">
              <img src={culture_5} alt="" />
              <div className="text">
                <p>Azərbaycan xalça toxuculuğu ənənəsi</p>
              </div>

            </div>
            <div className="box">
              <img src={culture_6} alt="" />
              <div className="text">
                <p>Tar ifaçılıq sənəti və hazırlanma ustalığı</p>

              </div>
            </div>
            <div className="box">
              <img src={culture_7} alt="" />
              <div className="text">
                <p>Kəlağayı düzəldilməsi və geyinməsi ənənəsi</p>
              </div>
            </div>
            <div className="box">
              <img src={culture_8} alt="" />
              <div className="text">
                <p>Lahıc misgərlik sənəti</p>
              </div>
            </div>
            <div className="box">
              <img src={culture_9} alt="" />
              <div className="text">
                <p>Dolma hazırlanması və paylaşılması ənənəsi</p>
              </div>
            </div>
            <div className="box">
              <img src={culture_10} alt="" />
              <div className="text">
                <p>Pəhləvanlıq mədəniyyəti</p>

              </div>
            </div>
            <div className="box">
              <img src={culture_11} alt="" />
              <div className="text">
                <p>Çövkən – Ənənəvi Qarabağ atüstü oyunu</p>
              </div>
            </div>
            <div className="box">
              <img src={culture_12} alt="" />
              <div className="text">
                <p>Yallı (Köçəri, Tənzərə)</p>

              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="logos">
        <div className="top-box">
          <div className="img-box">
            <img src={logo1} alt="" />
          </div>
          <div className="img-box">
            <img src={logo2} alt="" />
          </div>
          <div className="img-box">
            <img src={logo3} alt="" />
          </div>
          <div className="img-box">
            <img src={logo4} alt="" />
          </div>
          <div className="img-box">
            <img src={logo5} alt="" />
          </div>
        </div>
        <div className="bottom-box">
          <div className="img-box">
            <img src={logo6} alt="" />
          </div>
          <div className="img-box">
            <img src={logo7} alt="" />
          </div>
          <div className="img-box">
            <img src={logo8} alt="" />
          </div>
          <div className="img-box">
            <img src={logo9} alt="" />
          </div>
          <div className="img-box">
            <img src={logo10} alt="" />
          </div>
          <div className="img-box">
            <img src={logo11} alt="" />
          </div>
        </div>
      </section>
    </div>
  )
}
export default Home