import React, { Component } from "react";

export class StateDemoWithClass extends Component {
  constructor() {
    super();
    this.state = { counter: 0, msg: "Welcome" };
  }
  componentDidMount() {
    document.title = `Clicked ${this.state.counter} times`;
  }
  componentDidUpdate() {
    document.title = `Clicked ${this.state.counter} times`;
  }
  increment() {
    this.setState({ counter: this.state.counter + 1 });
  }
  decr() {
    this.setState({ counter: this.state.counter - 1 });
  }
  render() {
    return (
      <div>
        <h2>{this.state.msg}</h2>
        <h2>Counter={this.state.counter}</h2>
        <button onClick={() => this.increment()}>Counter++</button>
        <button onClick={() => this.decr()}>Counter--</button>
      </div>
    );
  }
}

export default StateDemoWithClass;
