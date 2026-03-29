import React from 'react'

import { Form } from "semantic-ui-react";

export function UserForm(props) {
    //const {close,onReload,user} =props;
    const {user} =props;
  return (
   <Form className='user-form'>
    
    <Form.Group widths="equal">
        <Form.Input name="firstname" placeholder="Nombre"/>
        <Form.Input name="lastname" placeholder="Nombre"/>
    </Form.Group>



    <Form.Group widths="equal">
        <Form.Input name="email" placeholder="Correo"/>
        <Form.Dropdown placeholder="Seleccionar" options={roleOptions} selection/>
    </Form.Group>

          <Form.Input
        type="password"
        name="password"
        placeholder="Contraseña"
      />

      <Form.Button type="submit" primary fluid>
        {user ? "Actualizar usuario" : "Crear usuario"}
      </Form.Button>

   </Form>
    
  )
}


const roleOptions = [
  {
    key: "user",
    text: "Usuario",
    value: "user",
  },
  {
    key: "admin",
    text: "Administrador",
    value: "admin",
  },
];