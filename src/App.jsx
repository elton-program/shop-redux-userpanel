import React from "react";
import Router from "./router/Router";

import toast, { Toaster } from 'react-hot-toast';

const App = () => {
  return (
    <div>
      <Toaster />
      <Router />
    </div>
  );
};

export default App;
