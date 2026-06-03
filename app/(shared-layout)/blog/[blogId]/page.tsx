import React from 'react'
interface BlogProps{
    params: Promise<{blogId: string}>
}

async function DetailPage({params}:BlogProps) {
    const {blogId} = await params;
  return (
    
    <div> {blogId}</div>
  )
}


export default DetailPage;