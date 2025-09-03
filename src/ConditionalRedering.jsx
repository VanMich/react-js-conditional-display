import React, { useState } from 'react'

export const ConditionalRedering = () => {

  // creation d'un etat pour cas de connexio ou non
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  
  // on ree un nom d'utilisateur pour personnaliser chaque connexion
  const [name, setName] = useState('')

  // fonction pour iverser l'etat de connexion
  const changeConnexion = () => {
    setTimeout(() => setIsLoggedIn(!isLoggedIn), 1000)
  }

  return (
    <div style={styles.container}>
      {
        isLoggedIn ? (
          <div>
            <p>Bienvenue {name}</p>
            <button onClick={changeConnexion}>Deconnexion</button>
          </div>
        ):(
          <div>
            <input 
              type="text" 
              placeholder='Veuillez entrer votre nom...'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <p>Deconnexion reussie</p>
            <button onClick={changeConnexion}>Connexion</button>
          </div>
        )
      }
      

    </div>
  )
}


const styles = {
  container: {
    width: '100%',
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center'
  }
}
