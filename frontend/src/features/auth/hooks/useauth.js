import {useContext} from 'react'
import { AuthContext } from '../auth.context'
import { login, register, getme } from "../services/auth.api";

export let Useauth = () => {
    let context = useContext(AuthContext)
    let {user,setuser,loading,setloading} = context

    let handlelogin =async(username,password) => {
        setloading(true)
        try {
            let res =await  login(username,password)
            setuser(res.user)
          setloading(false)
          }
          catch(err){
          setloading(false)
throw err          
        }
    }
      let handleregister =async  (username,email,password) => {
        setloading(true)
        try {
            let res =await register(username,email,password)
            setuser(res.user)
            setloading(false)
        }
        catch(err){
          console.log(err);
          setloading(false)
     
        }
    }
      return{user,loading,handlelogin,handleregister}
}