import React from 'react'
import Addbook from '@/Forms/Addbook';
import { Navigate, useNavigate } from 'react-router-dom';
import Navbar from '../NavBar/Navbar';

const Addbooks = () => {
  return (
    <>
    <Navbar/>
    <div>Addbooks</div>
    <Addbook />
    </>
  )
}

export default Addbooks