import React, {useState} from 'react';
import {Tab} from "semantic-ui-react";

//import { RegisterForm } from '../../../components/Admin/Auth';
// Verifica que esta línea existe y la ruta es correcta:
//import LogoWhite from '../assets/logo-white.png';
import "./Auth.scss";
import { RegisterForm } from '../../../components/Admin/Auth';

export function Auth() {

  const [activeIndex, setActiveIndex]= useState(1);
  const openLogin=()=>setActiveIndex(0);
  const panes = [
    {
        menuItem: "Entrar",
        render: () => (
            <Tab.Pane>
                <h2>Login FORM</h2>
            </Tab.Pane>
        ),
    },
    {
        menuItem: "Nuevo usuario",
        render: () => (
            <Tab.Pane>
                <h2>Register FORM</h2>
      
                
            </Tab.Pane>
        ),
    },
];
  return (
    <div className='auth'>
      

      
      
      
      <Tab 
      panes={panes} 
      className="auth__form"
      activeIndex={activeIndex} 
      onTabChange={(_,data)=>setActiveIndex(data.activeIndex)}  />
    </div>
  )
}
