import React from "react";

function TodoItems(props) {
  return (
    <>
      <h1>{props.details.name}</h1>
      <h1>{props.details.email}</h1>
    </>
  );
}

export default TodoItems;
