import React from 'react'
import Room from '../../../components/Room';

const RoomPage = async ({params}) => {
  const roomID =  ( await params).roomID;

  return (
    <div><Room roomID={roomID} /></div>
  )
}

export default RoomPage