import React from 'react'

const Card = ({elem}) => {
  return (
    <div>
       <a  href={elem.url} target="_blank">
          <div>
            <div
              className="h-35 w-44 bg-white rounded-xl overflow-hidden"
             
            >
              <img
                src={elem.download_url}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <h2 className="font-bold text-lg">{elem.author}</h2>
          </div>
        </a>
    </div>
  )
}

export default Card
