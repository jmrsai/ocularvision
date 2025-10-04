import { useState } from 'react'

export default function Community() {
  const [posts, setPosts] = useState([
    { id: 1, user: 'Sarah M.', content: 'Just completed my first week of vision therapy!', likes: 12 },
    { id: 2, user: 'Dr. Johnson', content: 'Remember to take regular screen breaks every 20 minutes.', likes: 24 }
  ])

  return (
    <div className="page">
      <h1>Eye Health Community</h1>
      <div className="community-feed">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <h4>{post.user}</h4>
            <p>{post.content}</p>
            <span>{post.likes} likes</span>
          </div>
        ))}
      </div>
    </div>
  )
}
