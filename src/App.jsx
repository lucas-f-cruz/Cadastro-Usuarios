
// import './App.css'
// import { useState, useEffect } from 'react'
// import UserCard from './components/UserCard'

// import axios from 'axios'
// NOTA!!!
// 1) (Função) em Códigos muito antigos, pode ser uma classe
// 2) Ele tem um (return)
// 3) Fora do (return) / Código JavaScript
// 4) Dentro do (return) / Código "HTML" pode se ter código JavaScript dentro dos {}

// function App() {


// const [name, setName] = useState("Lucas")
// const [email, setEmail] = useState("nfs000@gmail.com")
// const [age, setAge] = useState(100)
// const [users, setUsers] = useState([])

// useEffect(() => {
//   async function buscarUsuarios() {
//     const resposta = await axios.get('http://localhost:3000/usuarios')
//     console.log(resposta) 
// axios.get('http://localhost:3000/usuarios')
// .then(response => {
//   setUsers(response.data)
// })
// .catch(error => {
//   console.log("Erro ao buscar usuários:", error)
// })
// }
// buscarUsuarios()
// }, [])

// useState(Estado do React)
// Estado - Super Variável
// React - não fica carregando a tela por nada, e nem a tela toda

// 1) Variável en sí, que eu pego o valor dela
// 2) (set) uma função para colocar o valor dentro da variável

// let valorInput = "Lucas"

// function handleSubmit(event) {
//   event.preventDefault() // pra não reiniciar e não perder os dados
//  console.log("Deu Bom")

// setName("Gabriela Ligia")
// console.log(event)

// const newUser = {
//   id: Date.now(),
//   name,
//   email,
//   age,
// }

// console.log(users)


// Arrey pra adicionar os usuários
// setUsers([...users, newUser])
// [user1, user2, user3, user4...]
// ... / spread operator - manter todos que já tinha e add novo usuário
// }


// return (
//clasName no react
// <div className='app'>
// <h1>Cadastro de Usuários</h1>
{/* ------------------------FORMULÁRIO----------------------------- */ }
{/* on = ação - fazer alguma coisa / quando acontecer alguma coisa */ }
{/* React - reação/reagir */ }
{/* onChange = mudar */ }
{/* handle(Lidar com algo) Exemplo de texto muito usado */ }
// <form onSubmit={handleSubmit}>
//   <input
//     placeholder='Nome'
//     type='text'
//     value={name}
//     onChange={event => setName(event.target.value)}
//   />

// <input

//   placeholder='E-mail'
//   type='email'
//   value={email}
//   onChange={event => setEmail(event.target.value)}
// />

//   <input
//     placeholder='Idade'
//     type='number'
//     value={age}
//     onChange={event => setAge(event.target.value)}
//   />

//   <button type='submit'>Cadastrar</button>
// </form>
{/* ------------------------FORMULÁRIO----------------------------- */ }

// <div className='user-list'>

{/* {users.map((user) => (

          <div key={user.id}>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <p>{user.age}</p>
          </div>

        ))} */}
//         {users.map((user) => (
//           <UserCard key={user.id} user={user} />
//         ))}

//       </div>

//     </div>
//   )

// }

// export default App
// SOLUÇÃO DO CLAUDE IA-----------------------------------------------------------------------

import './App.css'
import { useState, useEffect } from 'react'
import UserCard from './components/UserCard'
import axios from 'axios'

function App() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [age, setAge] = useState("")
  const [users, setUsers] = useState([])

  // Buscar usuários do banco ao carregar a página
  useEffect(() => {
    async function buscarUsuarios() {
      const resposta = await axios.get('http://localhost:3000/usuarios')
      console.log(resposta.data)
      setUsers(resposta.data)
    }
    buscarUsuarios()
  }, [])

  // Cadastrar usuário no banco
  async function handleSubmit(event) {
    event.preventDefault()

    const newUser = { name, email, age }

    const resposta = await axios.post('http://localhost:3000/usuarios', newUser)

    // Adiciona o usuário retornado pelo banco na lista
    setUsers([...users, resposta.data])

    // Limpa os campos
    setName("")
    setEmail("")
    setAge("")
  }

  // Deletar usuário
  async function handleDelete(id) {
    await axios.delete(`http://localhost:3000/usuarios/${id}`)
    setUsers(users.filter(user => user._id !== id))
  }

  // Editar usuário
  async function handleUpdate(id, dadosAtualizados) {
    const resposta = await axios.put(`http://localhost:3000/usuarios/${id}`, dadosAtualizados)
    setUsers(users.map(user => user._id === id ? resposta.data : user))
  }

  return (
    <div className='app'>
      <h1>Cadastro de Usuários</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder='Nome'
          type='text'
          value={name}
          onChange={event => setName(event.target.value)}
        />
        <input
          placeholder='E-mail'
          type='email'
          value={email}
          onChange={event => setEmail(event.target.value)}
        />
        <input
          placeholder='Idade'
          type='number'
          value={age}
          onChange={event => setAge(event.target.value)}
        />
        <button type='submit'>Cadastrar</button>
      </form>

      <div className='user-list'>
        {
          users.map((user) => (
            <UserCard
              key={user._id}
              user={user}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          ))
        }
      </div>
    </div>
  )
}

export default App

// SOLUÇÃO DO CLAUDE IA-----------------------------------------------------------------------