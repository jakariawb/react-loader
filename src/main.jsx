import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './assets/Root/Root.jsx'
import Users from './Users/Users.jsx'
import Home from './HomeComponent/home/Home.jsx'
import About from './Aboiut/About.jsx'
import UserDetails from './userDetails/UserDetails.jsx'
import Post from './post/Post.jsx'
import PostBody from './post/postBody/PostBody.jsx'
import User2 from './User2/User2.jsx'
import Mobil from './User2/Mobil.jsx'
import MyCd from './HomeComponent/home/myCB/MyCd.jsx'
import Framework from './HomeComponent/home/framework/Framework.jsx'
import Skill from './HomeComponent/home/skill/skill.jsx'


const promise = fetch('https://jsonplaceholder.typicode.com/posts')
  .then(res => res.json())

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true, Component: App
      },
      // {
      //     path :'education',
      //     Component : App
      // },
      {
        path: 'Home',
         loader : ()=> 
          fetch('skillsData.json'),
         Component: Home
      },
      {
        path : 'framework/:frameId',
        loader : async ({params})=>{
         const res = await fetch("skillsData.json")
         const  data= await res.json()

       const use =  data.find(item=> (item.id===parseInt(params.frameId)))
       return use
        
        },
        Component : Framework
      },
       {
        path : 'my',
        Component : MyCd
       },
      {
        path: 'Users',
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users
      },
      {
        path: 'users/:usersId',
        loader: ({ params }) =>

          fetch(`https://jsonplaceholder.typicode.com/users/${params.usersId}`),

        Component: UserDetails
      },
      {
        path: 'post',
        loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
        Component: Post
      },
      {
        path: 'posts/:postId',
        loader: ({ params }) =>

          fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostBody
      },
      {
        path: 'About',
        element: <Suspense fallback={<span><p>loading....</p></span>}>
          <About promise={promise}></About>
        </Suspense>
      },

      {
        path: 'user2',
        loader: () => fetch('userData.json'),
        Component: User2
      },
      {
        path: 'usersNumber/:numberId',
        loader: async ({ params }) => { 
         const res = await fetch('/userData.json');
           const data = await res.json(); 
          
          const use = data.find(item=>(item.id === parseInt(params.numberId))  )
          return use
         },
         Component : Mobil

      }

    ]

  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
