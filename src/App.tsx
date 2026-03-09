import * as React from 'react';
import { RouterProvider } from 'react-router';

import { router } from './routes.ts';
import './App.css'

function App() {
  return (
    <React.Fragment>
      <RouterProvider router={router} />
    </React.Fragment>
  )
}

export default App
