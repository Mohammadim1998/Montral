'use client'
import React from 'react';

function CreateMenuItems({item}) {

	if (item.child && item.child.length > 0) {
    return (
      <li className='absolute'>
        {item.title}
        <ul className='relative'>
          {item.child.map((childItem, index) => (
            <CreateMenuItems key={index} item={childItem} />
          ))}
        </ul>
      </li>
    );
  } else {
    return <li className='absolute'>{item.title}</li>;
  }

}

export default CreateMenuItems;