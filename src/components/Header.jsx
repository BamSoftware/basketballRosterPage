import React from 'react'
import { navLinks } from '../../constants'
import Button from './Button'

const Header = () => {


  return (
    <nav>
      <div className='bg-blue-600'>
        <a href='#home' className='flex items-center gap-2'>
          <img src='/images/Team Logo.png' alt='logo' />
        </a>
        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.link}`}>
                {link.title}
              </a>
            </li>
          ))}
        </ul>
        <Button />
      </div>
    </nav>
    
  )
}

export default Header