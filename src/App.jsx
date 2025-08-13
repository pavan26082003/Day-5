import React, { Component } from "react";
// import SuperTeacher from "./Higher";

import Wrap from "./Higher";

export default class App extends Component {
  componentDidMount() {
    console.log("App mounted");
  }

  componentDidUpdate() {
    console.log("App updated");
  }

  componentWillUnmount() {
    console.log("App will unmount");
  }

  render() {
    return (
      <div>
        <h1>Day 5</h1>
        {/* <SuperTeacher subject="maths" /> */}
        <Wrap   name="pavan" age="22" />
      </div>
    );
  }
}
