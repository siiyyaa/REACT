import React from 'react'

function Student({name,course,Marks}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Marks: {Marks}</p>
    </div>
  )
}

export default Student