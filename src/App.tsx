import { useState, useEffect } from 'react'

// interface CardProps {
//   title: string
//   price: number
//   inStock: boolean
// }

interface User {
  id: number
  name: string
  email: string
}

// function Card({ title, price, inStock }: CardProps) {
//   return (
//     <div>
//       <h2>{title}</h2>
//       <p>가격: {price}원</p>
//       <p>재고: {inStock ? "있음" : "없음"}</p>
//     </div>
//   )
// }

function App() {
  // const [user, setUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data: User[]) => {
        setUsers(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <p>로딩 중...</p>
  
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name} - {user.email}</li>
      ))}
      

{/*       
      {user ? (
        <p>{user.name}님 환영합니다!</p>
      ) : (
        <button onClick={() => setUser({ id: 1, name: "철수", email: "chulsoo@gmail.com" })}>
          로그인
        </button>
      )}
       */}
      {/* <Card title="노트북" price={1500000} inStock={true} />
      <Card title="노트북" price="비싸요" inStock={true} />
      <Card title="마우스" price={25000} inStock={false} /> */}
    </ul>
  )
}

export default App