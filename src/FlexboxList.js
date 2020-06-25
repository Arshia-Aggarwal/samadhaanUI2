import React from "react";
// -----------------fontawesome----------------------
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { faList } from "@fortawesome/free-solid-svg-icons";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { faCog } from "@fortawesome/free-solid-svg-icons";
// --------------------------------------------------------
import Flexbox from "./Flexbox";
import "./FlexboxList.css";
import { dataarray } from "./dataarray";

const FlexboxList = ({ dataarray }) => {
  return (
    <div>
      <div class="container-fluid">
        <div class="row">
          <div class="col-3 column3" style={{ position: "fixed", zIndex: "1" }}>
            <div className="subpanel" style={{ color: "blue" }}>
              All complaints
            </div>
            <FontAwesomeIcon className="fa" icon={faList} />
            <br />
            <hr />
            <div className="subpanel" style={{ color: "green" }}>
              Processing{" "}
            </div>
            <FontAwesomeIcon
              className="fa fa-cog fa-spin fa-pulse fa-3x fa-fw"
              icon={faCog}
            />
            <br />
            <hr />
            <div className="subpanel" style={{ color: "#FFD700" }}>
              Completed{" "}
            </div>
            <FontAwesomeIcon className="fa" icon={faCheck} />
            <br />
            <hr />
            <div className="subpanel" style={{ color: "red" }}>
              Ignore{" "}
            </div>
            <FontAwesomeIcon className="fa" icon={faTimes} />
            <br />
          </div>
          <div class="col flexlist">
            <Flexbox
              id={dataarray[0].id}
              name={dataarray[0].name}
              department={dataarray[0].department}
              number={dataarray[0].number}
            />
            <Flexbox
              id={dataarray[1].id}
              name={dataarray[1].name}
              department={dataarray[1].department}
              number={dataarray[1].number}
            />
            <Flexbox
              id={dataarray[2].id}
              name={dataarray[2].name}
              department={dataarray[2].department}
              number={dataarray[2].number}
            />
            <Flexbox
              id={dataarray[3].id}
              name={dataarray[3].name}
              department={dataarray[3].department}
              number={dataarray[3].number}
            />
            <Flexbox
              id={dataarray[4].id}
              name={dataarray[4].name}
              department={dataarray[4].department}
              number={dataarray[4].number}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlexboxList;
