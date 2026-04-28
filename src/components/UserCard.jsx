import './UserCard.css'

// function UserCard({ user }) {

//     return (
//         <div className='user-card'>

//             <img className='user-card-avatar' src={`https://robohash.org/${user._id}`} />

//             <div className='user-card-info'>
//                 <p>Nome: {user.name}</p>
//                 <p>E-mail: {user.email}</p>
//                 <p>Idade: {user.age}</p>
//             </div>
//         </div>
//     )
// }
// function UserCard({ user, onDelete, onUpdate }) {
//     return (
//         <div className='user-card'>
//             <img className='user-card-avatar' src={`https://robohash.org/${user._id}`} />

//             <div className='user-card-info'>
//                 <p>Nome: {user.name}</p>
//                 <p>E-mail: {user.email}</p>
//                 <p>Idade: {user.age}</p>
//             </div>

//             <button onClick={() => onDelete(user._id)}>Deletar</button>
//             <button onClick={() => onUpdate(user._id, { name: "Novo Nome", email: user.email, age: user.age })}>Editar</button>
//         </div>
//     )
// }

// export default UserCard
// function UserCard({ user, onDelete, onUpdate }) {
//     return (
//         <div className='user-card'>
//             <img className='user-card-avatar' src={`https://robohash.org/${user._id}`} />

//             <div className='user-card-info'>
//                 <p>Nome: {user.name}</p>
//                 <p>E-mail: {user.email}</p>
//                 <p>Idade: {user.age}</p>
//             </div>

//             <div className='user-card-buttons'>
//                 <button className='btn-deletar' onClick={() => onDelete(user._id)}>Deletar</button>
//                 <button className='btn-editar' onClick={() => onUpdate(user._id)}>Editar</button>
//             </div>
//         </div>
//     )
// }

// export default UserCard

import { useState } from 'react'
import './UserCard.css'

function UserCard({ user, onDelete, onUpdate }) {
    const [editando, setEditando] = useState(false)
    const [name, setName] = useState(user.name)
    const [email, setEmail] = useState(user.email)
    const [age, setAge] = useState(user.age)

    function handleSalvar() {
        onUpdate(user._id, { name, email, age })
        setEditando(false)
    }

    return (
        <div className='user-card'>
            <img className='user-card-avatar' src={`https://robohash.org/${user._id}`} />

            {editando ? (
                <div className='user-card-info'>
                    <input value={name} onChange={e => setName(e.target.value)} placeholder='Nome' />
                    <input value={email} onChange={e => setEmail(e.target.value)} placeholder='E-mail' />
                    <input value={age} onChange={e => setAge(e.target.value)} placeholder='Idade' type='number' />
                </div>
            ) : (
                <div className='user-card-info'>
                    <p>Nome: {user.name}</p>
                    <p>E-mail: {user.email}</p>
                    <p>Idade: {user.age}</p>
                </div>
            )}

            <div className='user-card-buttons'>
                <button className='btn-deletar' onClick={() => onDelete(user._id)}>Deletar</button>
                {editando ? (
                    <button className='btn-editar' onClick={handleSalvar}>Salvar</button>
                ) : (
                    <button className='btn-editar' onClick={() => setEditando(true)}>Editar</button>
                )}
            </div>
        </div>
    )
}

export default UserCard

