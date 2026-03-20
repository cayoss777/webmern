import React from "react";
import { Form } from "semantic-ui-react";
import { useFormik } from "formik";


import { inititalValues,validationSchema } from "./LoginForm.form";
import { Auth } from "../../../../api/auth";
import { useAuth } from "../../../../hooks";


const authController = new Auth();


export function LoginForm() {

    const {login} = useAuth();
    
    const formik = useFormik({
    initialValues: inititalValues(),
    validationSchema: validationSchema(),
    validateOnChange: false,
    onSubmit: async (formValue) => {
      try {
        const response = await authController.login(formValue);
        login(response.access);
        console.log(response);   
//        authController.setAccessToken(response.access);
  //      authController.setRefreshToken(response.refresh);

      //  login(response.access);
      } catch (error) {
        console.error(error);
      }
    },
  });

    return (
        <Form onSubmit={formik.handleSubmit}>
      <Form.Input
        name="email"
        placeholder="Correo electronico"
        onChange={formik.handleChange}
        value={formik.values.email}
        error={formik.errors.email}
      />
      <Form.Input
        name="password"
        type="password"
        placeholder="Contraseña"
        onChange={formik.handleChange}
        value={formik.values.password}
        error={formik.errors.password}
      />

      <Form.Button type="submit" primary fluid loading={formik.isSubmitting}>
        Entrars
      </Form.Button>
    </Form>
    );
}