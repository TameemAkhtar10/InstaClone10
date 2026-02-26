import { createContext,useState } from "react";



export let Postcontext = createContext()

export let PostContextprovider = (props)=> {
    const [loading, setloading] = useState(false)
    const [feed, setfeed] = useState(null)
    const [posts, setposts] = useState(null)


    return (
        <Postcontext.Provider value={{loading,setloading,feed,setfeed,posts,setposts}}>
            {props.children}
        </Postcontext.Provider>
    )
}