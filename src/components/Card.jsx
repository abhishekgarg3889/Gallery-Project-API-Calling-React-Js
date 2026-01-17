import React from 'react'

const Card = (props) => {
  return (
    <div>
          <a href={props.elem.url} target='_blank' >
    <div>
  <img className='h-40 w-40object-cover' src= {props.elem.download_url} alt="" />
</div>
<h2 className='font-bold text-lg'> {props.elem.author}</h2>
</a>
    </div>
  )
}

export default Card