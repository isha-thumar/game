import React, { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
function Seco() {
  const [getdata, setGEtadat] = useState(localStorage.getItem("data"));

  useEffect(() => {
    setGEtadat(localStorage.getItem("data"));
  }, [getdata]);
  let boxSize = getdata.slice(0, 1);
  let boxType = getdata.slice(1);
  let total = boxSize * boxSize;
  const navigate = useNavigate();
  let element = [];
  let val = 1;
  let row = boxSize;
  for (let index = 0; index < row; index++) {
    element[index] = [];
    for (let j = 0; j < row; j++) {
      element[index][j] = val++;
    }
  }
  const [red, setRed] = useState([]);
  console.log("red: ", red);
  const myclickevent = (indx, sub) => {
    if (boxType == "x") {
      funToggle(indx - 1, sub - 1);
      funToggle(indx - 1, sub + 1);
      funToggle(indx + 1, sub - 1);
      funToggle(indx + 1, sub + 1);
    } else if (boxType == "+") {
      funToggle(indx - 1, sub);
      funToggle(indx + 1, sub);
      funToggle(indx, sub + 1);
      funToggle(indx, sub - 1);
    } else if (boxType == "w") {
      
         funToggle(indx == 0 ? boxSize - 1 :indx-1, sub); // up  
      funToggle(indx == boxSize - 1 ? 0 : indx + 1, sub); //dwon
      funToggle(indx, sub == boxSize - 1 ? 0 : sub + 1);  //right
      // funToggle(indx, sub - 1);
      funToggle(indx, sub  == 0 ? boxSize -1 :sub - 1);

    }
    funToggle(indx, sub, true);
  };
  useEffect(() => {
    let newdata = [...red];
    let n = 0;
    while (n < 11) {
      let a = parseInt(Math.random() * 5);
      let b = parseInt(Math.random() * 5);
      console.log(newdata[newdata?.length - 1], newdata[0]);
      let find = newdata.some((item) => item?.[0] == [a] && item?.[1] == [b]);
      if (!find) {
        myclickevent(a, b);
      }
      n++;
      console.log("a: ", a, b);
    }
  }, []);

  const funToggle = (row, col, checkwin = false) => {
    if (row == -1 || col == -1) return;
    if (row == boxSize || col == boxSize) return;
    setRed((prev) => {
      let newdata = [...prev];

      let removeIndex = newdata.findIndex(
        (item) => item?.[0] === row && item?.[1] === col
      );

      if (removeIndex === -1) {
        newdata.push([row, col]);
      } else {
        newdata.splice(removeIndex, 1);
      }
      if (checkwin && newdata.length == 0) {
        alert("you win");
      }
      return newdata;
    });
  };
  return (
    <div>
      <div className="">
        {" "}
        <button
          onClick={() => {
            navigate("/");
          }}
        >
          back
        </button>
      </div>
      {getdata}
      <div>
        <table>
          {element.map((item, indx) => (
            <tr key={indx}>
              {item.map((itm, sub) => {
                return (
                  <button
                    key={sub}
                    style={{
                      margin: "2px",
                      backgroundColor: red.find(
                        (item) => item?.[0] == [indx] && item?.[1] == [sub]
                      )
                        ? "red"
                        : "",
                    }}
                    onClick={() => {
                      myclickevent(indx, sub);
                    }}
                  >
                    <td>{itm}</td>
                  </button>
                );
              })}
            </tr>
          ))}
        </table>
      </div>
    </div>
  );
}

export default Seco;
