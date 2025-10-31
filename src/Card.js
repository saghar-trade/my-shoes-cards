import React, { Component } from "react";
import Button from "./Button";
import "./Card.css";

export default class Card extends Component {
  render() {
    const { shoeName, shoePic } = this.props;
    return (
      <div className="col">
        <div className="card">
          <img className="card-img" src={shoePic} alt=""></img>
          <div className="card-body">
            <h5 className="card-title"> {shoeName}</h5>
            <p className="card-text">
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </p>
            <Button />
          </div>
        </div>
      </div>
    );
  }
}

Card.defaultProps = { shoePic: "./images/notfound.png" };
