
import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth'
import './App.css'
import { auth } from './fire'
import { useState } from 'react'

const githubprovider=new GithubAuthProvider()
githubprovider.addScope("user:email");
const singinprovider=new GoogleAuthProvider()

function App() {
const [user,setuser]=useState(null)


const hendlegithub=()=>{
  signInWithPopup(auth,githubprovider)
  .then((r)=>{
    console.log(r.user)
    const loginguser=r.user;
    if(!loginguser.email){
      if(loginguser.providerData){
        const gitprovider = loginguser.providerData.find(
          (p) => p.providerId==='github.com'
         
        );
         if (gitprovider) {
           console.log(gitprovider.email);
         }
      }
    }
setuser(r.user);
  })
  .catch((e)=>{
console.log(e)
  })
}
const singouthendle=()=>{
  signOut(auth)
  .then(()=>{
    setuser(null)

  })
  .catch(()=>{

  })
}

const singinhendle=()=>{
  signInWithPopup(auth,singinprovider)
  .then((result)=>{
   setuser(result.user)
  })
  .then(()=>{

  })
}

  return (
    <>
      <h1>google sing in sing out</h1>
      <button onClick={hendlegithub}> sing in github</button>
      {user && (
        <div>
          <p>{user.displayName}</p>
          <p>{user.email}</p>
          <img src={user.photoURL} alt="" />
        </div>
      )}
      {user && (
        <div>
          <p>{user.displayName}</p>
          <p>{user.email}</p>
        </div>
      )}

      {user ? (
        <button onClick={singouthendle}>sing out</button>
      ) : (
        <button onClick={singinhendle}>sing in</button>
      )}
    </>
  );
}

export default App
