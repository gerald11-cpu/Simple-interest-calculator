import "./App.css";
import { Button, FloatingLabel, Form } from "react-bootstrap";
import "./bootstrap.min.css";
import { use, useState } from "react";

function App() {
  const [amount, setAmount] = useState(0);
  const [year, setYear] = useState(0);
  const [rate, setRate] = useState(0);

  const [interest, setInterest] = useState(0);

  const reset = (e) => {
    setAmount(0);
    setYear(0);
    setRate(0);
    setInterest(0);
  };

  return (
    <>
      <div className="container  w-50 mt-5 p-5 bg-info">
        <h1 className="text-warning mt-5 text-center ">
          simple Interest Calculator
        </h1>
        <div className="total text-center text-light">
          <h2>&#8377; {interest}</h2>
          <p>Your Total Interest</p>
        </div>
        <div className="m-5">
          <FloatingLabel controlId="floatingPassword1" label="Amount">
            <Form.Control
              type="text"
              placeholder="Amount"
              onChange={(e) => {
                setAmount(e.target.value);
              }}
              value={amount || ""}
            />
          </FloatingLabel>
        </div>
        <div className="m-5">
          <FloatingLabel controlId="floatingPassword2" label="Year">
            <Form.Control
              type="text"
              placeholder="Year"
              onChange={(e) => {
                setYear(e.target.value);
              }}
              value={year || ""}
            />
          </FloatingLabel>
        </div>
        <div className="m-5">
          <FloatingLabel controlId="floatingPassword3" label="Rate">
            <Form.Control
              type="text"
              placeholder="Rate"
              onChange={(e) => {
                setRate(e.target.value);
              }}
              value={rate || ""}
            />
          </FloatingLabel>
        </div>

        <div className="d-flex justify-content-between ">
          <Button
            className="btn btn-primary"
            onClick={(e) => {
              setInterest(amount * (rate / 100) * year);
            }}
          >
            Submit
          </Button>
          <Button className="btn btn-outline-danger" onClick={(e) => reset(e)}>
            Reset
          </Button>
        </div>
      </div>
    </>
  );
}

export default App;
