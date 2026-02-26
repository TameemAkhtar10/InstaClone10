import { createContext, useState } from 'react'

export let AuthContext = createContext()

export let Authprovider = (props) => {
    const [user, setuser] = useState(null)
    const [loading, setloading] = useState(false)


    return (
        <AuthContext.Provider value = {{user,loading,setuser,setloading}}>
        {props.children}
        </AuthContext.Provider>
    )


}