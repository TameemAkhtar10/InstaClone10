import axios from 'axios'

let api = axios.create({
    baseURL: 'http://localhost:3000/api/auth',
    withCredentials: true
})

export let login = async (username, password) => {
    try {
        let res = await api.post('/login', {
            username,
            password
        }
        )
        return res.data
    }
    catch (err) {
        throw err

    }
}
export let register = async (username, email, password) => {
    try {
        let res = await api.post('/register',
            {
                username,
                email,
                password
            }
        )
        return res.data
    }
    catch (err) {
throw err
    }
}
export let getme = async () => {
    try {
        let res = await api.get('/get-me')
        return res.data
    }
    catch (err) {
        console.log(err);

    }
}