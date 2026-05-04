import { createBrowserRouter } from "react-router";
import Books from "../components/Books";
import HomePage from "../components/HomePage";
import MainLayout from "../components/MainLayout";
import ErrorPage from "../components/ErrorPage";
import BookDetails from "../components/BookDetails";
import Chart from "../components/Chart";

export const router = createBrowserRouter([
  {
     path: '/',
     element: <MainLayout></MainLayout>,
     children: [
       {
          index: true,
          element: <HomePage></HomePage>
       },
       {
          path: '/books',
          element: <Books></Books>
       },
       {
          path: '/bookDetails/:id',
          element: <BookDetails></BookDetails>,
          loader: () => fetch('/booksData.json')
       },
       {
          path: '/chart',
          element: <Chart></Chart>
       }


     ],
     errorElement: <ErrorPage></ErrorPage>
  }
 
])