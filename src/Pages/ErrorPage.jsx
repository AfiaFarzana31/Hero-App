import React from "react";
import { useRouteError } from "react-router";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Error from "../Components/Error";

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <>
      <Navbar />
      <div>{error.message}</div>
      <Error />
      <Footer />
    </>
  );
};

export default ErrorPage;
