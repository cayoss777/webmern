import React, {useState} from 'react';
import { Tab } from "semantic-ui-react";
//import { RegisterForm } from '../../../components/Admin/Auth';
import { RegisterForm } from '../../../components/Admin/Auth/RegisterForm/RegisterForm';
import "./Auth.scss";
import { LoginForm } from '../../../components/Admin/Auth/LoginForm/LoginForm';

export function Auth() {
    const [activeIndex, setActiveIndex] = useState(1); // 0 para empezar en "Entrar"

    const panes = [
        {
            menuItem: "Entrar",
            render: () => (
                <Tab.Pane>
                    <h2>Login FORM</h2>
                    {/* Aquí irá el LoginForm cuando lo crees */}
                    <LoginForm />
                </Tab.Pane>
            ),
        },
        {
            menuItem: "Nuevo usuario",
            render: () => (
                <Tab.Pane>
                    <h2>Registero FORM</h2>
                    <RegisterForm/>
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
                onTabChange={(_, data) => setActiveIndex(data.activeIndex)} 
            />
        </div>
    );
}