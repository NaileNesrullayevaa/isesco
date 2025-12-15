import React from 'react'
import './popbox.scss'
const Popbox = ({ data }) => {
    return (
        <div className="pop-boxess">
            <div className="left-box">
                <h3>{data.title}</h3>
            </div>
            <div className={`right-box ${data.columnCount==4 ? 'grid-4':''}`}>
                {data.images?.map((item, i) => (
                    <div className="box" key={i}>
                        <img src={item.image} alt="" />
                        <div className="title">
                            <h3>{item.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Popbox