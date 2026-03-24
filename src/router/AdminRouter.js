import React from "react";
import { Routes, Route } from "react-router-dom";

import { AdminLayout } from "../layouts";
import { Auth, Users, Blog,Cursos, Men, News } from "../pages/admin";
import { useAuth } from "../hooks";



//const user= {email:"yimis@gmail.com"};
//const user = null;

export function AdminRouter() {

  console.log(useAuth());
  
  const {user} = useAuth();
  const loadLayout = (Layout, Page) => {
    return (
      <Layout>
        <Page />
      </Layout>
    );
  };

  return (
    <Routes>
      {!user ? (
        <Route path="/admin/*" element={<Auth/>} />
        //<Route path="/admin/*" element={loadLayout(AdminLayout, Auth)} />
      ) : (
        <>
          {["/admin", "/admin/blog"].map((path) => (
            <Route
              key={path}
              path={path}
              element={loadLayout(AdminLayout, Blog)}
            />
          ))}
          <Route
            path="/admin/users"
            element={loadLayout(AdminLayout, Users)}
          />

                    <Route
            path="/admin/cursos"
            element={loadLayout(AdminLayout, Cursos)}
          />

   
            <Route
            path="/admin/men"
            element={loadLayout(AdminLayout, Men)}
          />
          
          <Route
            path="/admin/news"
            element={loadLayout(AdminLayout, News)}
          />
        </>
      )}
    </Routes>

  );
  
}

