import React, { useState } from "react";
import '../list.css'
import { Menu }  from 'lucide-react'

function List({ mode, setMode, show, setShow }) {

  return (

        <div className={`${mode ? 'list-dark' : 'list'}`}>
          <button 
          className={`${mode ? "button-dark" : "button"}`}
          onClick={() => setShow(!show)}>
            {show ? "Hide Prices" : "Show Prices"}
          </button>

          <button 
          className={`${mode ? "button-dark" : "button"}`}
          onClick={() => setMode(!mode)}>
            {mode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

  );
}

export default List;
