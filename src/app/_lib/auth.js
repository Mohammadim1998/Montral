import axios from 'axios'

export const checkTokenValidity = async () => {
    const token = localStorage.getItem('Token')
    if (!token) return false

    try {
        const res = await axios.get('/api/Validate-token', {
            headers: {
                'x-auth-user-token': token,
            },
        })

        return res.data.status === true
    } catch (err) {
        return false
    }
}
