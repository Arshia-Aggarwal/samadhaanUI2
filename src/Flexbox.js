import React from "react";
import "./Flexbox.css";
import { dataarray } from "./dataarray";

const Flexbox = ({ department, name, number, id }) => {
  return (
    <div className="complaint">
      <div className="title">
        <div class="container-fluid">
          <div class="row">
            <div class="col-sm">
              <h4>NAME</h4>
            </div>
            <div class="col-sm">
              <h4>ADDRESS</h4>
            </div>
            <div class="col-sm ">
              <h4>PHONE NUMBER</h4>
            </div>
          </div>
        </div>
      </div>
      <div class="container-fluid">
        <div class="row">
          <div class="col-3 column">
            <h5>Department</h5>
            <hr />
            <h5> Date</h5>
          </div>
          <div class="col">
            <div className="data">
              <h6>
                {" "}
                Department={department}
                <br />
                Name={name}
                <br />
                Complaint Number={number}
                <br />
                ID={id}
                <br />
                <a href="https://www.instagram.com"> The file attachment:</a>
              </h6>
            </div>
            <div className="buttons">
              <button
                type="button"
                class="btn btn-outline-secondary"
                data-target="#collapseExample"
                data-toggle="collapse"
                aria-expanded="false"
                aria-controls="collapseExample"
              >
                Feedback
              </button>
              <button type="button" class="btn btn-outline-secondary">
                Mark Complete
              </button>
              <button type="button" class="btn btn-outline-secondary">
                Transfer
              </button>
              <button type="button" class="btn btn-outline-secondary">
                Ignore
              </button>
              <div class="collapse" id="collapseExample">
                <div class="card card-body">
                  ENTER FEEDBACK
                  <input type="text" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flexbox;
