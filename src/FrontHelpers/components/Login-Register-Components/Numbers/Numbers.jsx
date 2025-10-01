import React from 'react'

const Numbers = ({ title, value, setTeamLength }) => {
  const onValueChange = e => {
    setTeamLength(e.target.value)
  }

  return (
    <div className='flex justify-between px-[16px] py-1 h-[34px] border-b-[1px] border-b-[#8C8C8C] last:border-b-0 text-base'>
      <label htmlFor={title} className='text-[#2F2E41]'>
        {title}
      </label>
      <input
        id={title}
        type='checkbox'
        name='team-length'
        value={value}
        className='w-[22px h-[22px]'
        onChange={onValueChange}
      />
    </div>
  )
}

export default Numbers
