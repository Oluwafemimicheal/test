import { useEffect, useState, useContext, useReducer } from "react"
import { Link, useParams } from "react-router-dom"
import Card from "./Card"
import Spinner from "./Spinner"
import { ThemeContext } from "../context/ThemeContext"
import useFetch from "./util/useFetch"


export const Home = () => {
    


    return (
        <div>
            <h1>Home</h1>
            <button>Switch Mode</button>
            <h2>Count</h2>
            <button onClick={() => dispatch({ type: "increment" })}>+</button>
            <button onClick={() => dispatch({ type: "decrement" })}>-</button>

        </div>
    )
}

export const Profile = () => {
    const {data, loading, error} =useFetch("https://dummyjson.com/post?limit=5")

    const { theme } = useContext(ThemeContext)

    const style = {
        backgroundColor: theme === "light" ? "white" : "black",
        color: theme === "light" ? "black" : "white",
        height: "100vh"
    }

  
    return (
        <div style={style} className="flex ">
            {loading && <Spinner />}
            {data.map((post) => {
                return <Card key={post.id} postId={post.id}>
                    <h1>{post.title}</h1>
                    <ul>
                        {post.tags.map((tag, index) => {
                            return <div key={index}>
                                <li>{tag}</li>
                            </div>
                        })}
                    </ul>
                </Card>
            })}
        </div>
    )
}





export const ProfileDetails = () => {
    const { id } = useParams()
      const {data, loading, error} =useFetch("https://dummyjson.com/post?limit=5")

    const postDetails = data.filter((post) => post.id === Number(id))
    console.log(postDetails)

   
    return (
        <div>
            {loading && <Spinner />}
            {
                postDetails.map((post) => {
                    return <div key={post.id}>
                        <h1>{post.body}</h1>
                    </div>
                })
            }
        </div>
    )
}

export const Navbar = () => {
    return (
        <div className="w-full bg-blue-600 text-white p-5 shadow-lg">
            <ul className="w-[1200px] mx-auto flex justify-center items-center gap-10">
                <li><Link to={'/'}>
                    Home</Link></li>
                <li><Link to={'/profile'}>
                    Profile</Link></li>

            </ul>
        </div>
    )
}
