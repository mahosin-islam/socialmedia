"use client";
import { api } from '@/convex/_generated/api'
import { useQuery } from 'convex/react'
function BlogPage() {
  const data =useQuery(api.post.getPosts)
           console.log("data",data)
  return (
    <div>
            <h2>hello blog page{data?.[0].title}</h2>
    </div>
  )
}

export default BlogPage