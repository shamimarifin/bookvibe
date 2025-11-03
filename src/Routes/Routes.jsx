import { createBrowserRouter} from 'react-router'
import Root from '../pages/Root/Root'
import Errorpage from '../pages/Errorpage/Errorpage'
import Home from '../pages/Home/Home'
import About from '../pages/About/About'
import BookDetails from '../pages/BookDetails/BookDetails'
import ReadList from '../ReadList/ReadList'


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Errorpage></Errorpage>,
    children: [
        {
            index: true,
            loader: ()=> fetch('booksData.json'),
            path: "/",
            Component: Home
        },

        {
            path: '/about',
            Component: About
        },

        {
          path: '/readlist',
          loader: ()=> fetch('booksData.json') ,
          Component: ReadList
        },

        {
            path: '/bookdetails/:id',
            loader : ()=> fetch('booksData.json'),
            Component: BookDetails
        }
    ]
  },
])