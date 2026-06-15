import React from "react";
import Bannar from "../../components/banar/Bannar";
import Books from "../Books/Books";
import { useLoaderData } from "react-router";

const Home = () => {
  const data = useLoaderData();
  console.log(data);

  return (
    <div>
      <Bannar></Bannar>
      <Books data={data}></Books>
    </div>
  );
};

export default Home;
