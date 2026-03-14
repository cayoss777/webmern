import React from "react";
import {Routes, Route} from "react-router-dom";
import { ClientLayout } from "../layouts";
import { Blog, Courses, Home} from "../pages/web";
import { Contact } from "../pages/web/Contact";

export function WebRouter() {
  const loadLayout = (Layout, Page) => {
    return (
      <Layout>
        <Page />
      </Layout>
    );
  };

  return (
    <Routes>
        <Route path="/" element={loadLayout(ClientLayout, Home)}/>

        <Route path="/blog" element={loadLayout(ClientLayout,Blog)}/>
        <Route path="/contact" element={loadLayout(ClientLayout,Contact)}/>

        <Route path="/courses" element={loadLayout(ClientLayout,Courses)}/>
    </Routes>
  );
}
