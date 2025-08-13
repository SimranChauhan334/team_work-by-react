
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "../components/profile.css"

const Profile = () => {
    
    const [user, setUser] = useState({})
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        const fetchUser = async () => {
           
            const token = localStorage.getItem("access_token")
            if(!token){
                setError('You Must Be Logges in')
                setLoading(false)
                return
            }

            const res = await fetch ('http://127.0.0.1:8000/api/current-user/',{
                headers :{
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },

            })

            if(!res.ok){
                throw new Error("Failed to fetch user data")
            }

            const data = await res.json()
            // console.log("Fetched user:", data)
            setUser(data)
            setLoading(false)
        }

          fetchUser()
    },[])

    if (loading) return <p>Loading profile...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return(
        <div className="user-details">
            <h1>Your Profile</h1>
            {/* <p><strong>User ID:</strong> {user.user_id}</p> */}
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>First Name:</strong> {user.first_name}</p>
            <p><strong>Last Name:</strong> {user.last_name}</p>
            <p><strong>Phone No:</strong> {user.phone_no}</p>
            <p><strong>Address:</strong> {user.address}</p>
        </div>
    )
}
export default Profile