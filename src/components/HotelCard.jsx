import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets.js";

const HotelCard = ({ room, index }) => {
  return (
    <Link
      to={"/room/" + room._id}
      onClick={() => window.scrollTo(0, 0)}
      key={room._id}
    >
      <img src={room.images[0]} alt="room" />

      <p>Best Seller</p>

      <div>
        <div>
          <p className="font-playfair text-xl font-medium text-gray-800 ">{room.hotel.name}</p>
          <div className="flex items-center gap-1">
            <img src={assets.starIconFillrd} alt="star-icon" />4.5
          </div>
        </div>
      </div>
    </Link>
  );
  
};

export default HotelCard;
