import React from 'react';
import { useNavigate } from 'react-router-dom';
const Card = ({ cardData }) => {
    const navigate = useNavigate()
    const handleNav =(e)=>{
console.log("link",e)
navigate(e)
    }
  return (
    <div className="cards-container flex flex-wrap gap-5 justify-center items-center mt-16">
      {cardData.map((card) => (
        <div key={card.id} className="card h-72">
          <div className="card__border"></div>
          <div className="card_title__container">
            <span className="card_title">{card.type.replace(/-/g, ' ')}</span>
            <p className="card_paragraph text-xl">{card.desc}</p>
          </div>
          <hr className="line" />
          <ul className="card__list">
            {card.features.map((feature, index) => (
              <li key={index} className="card__list_item">
                <span className="check">
                  <svg
                    className="check_svg"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      clipRule="evenodd"
                      d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                      fillRule="evenodd"
                    ></path>
                  </svg>
                </span>
                <span className="list_text">{feature}</span>
              </li>
            ))}
          </ul>
          <button onClick={()=>handleNav(card.link)} className="button">Explore {card.type}</button>
        </div>
      ))}
    </div>
  );
};

export default Card;
