import React from 'react'

const Table = ({tableData,handleEdit,handleDelete}) => {
  return (
    <table className='border w-full mt-5'>
        <thead>
            <tr className='bg-gray-200'>
                <th className='border border-gray-400 p-2'>Name</th>
                <th className='border border-gray-400 p-2'>Actions</th>
                <th className='border border-gray-400 p-2'>Email</th>
            </tr>
        </thead>
        <tbody>
          {tableData.map((data,idx) => {
          return (
            <tr key={idx}>
              <td className='border border-gray-400 px-4 py-2'>{data.name}</td>
              <td className='border border-gray-400 px-4 py-2'>{data.email}</td>
              <td className='border border-gray-400 px-4 py-2'>
                <button className='bg-blue-500 text-white px-4 py-2 rounded' onClick={() =>{
                  handleEdit(idx)
                }} >Edit</button>
                <button className='ml-2 bg-red-500 text-white px-4 py-2 rounded' onClick={() =>{
                  handleDelete(idx)
                }} >Delete</button>
              </td>
            </tr>
          )
            
          
           
        })}

        </tbody>
    </table>
  )
}

export default Table