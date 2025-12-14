import { useState } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState({
    pages: "",
    bugs: "",
    devHrs: "",
    testHrs: "",
    critical: "",
    major: "",
    highHrs: "",
    highCount: "",
    medHrs: "",
    medCount: "",
    lowHrs: "",
    lowCount: "",
  });

  const labels = {
    pages: "Pages/Stories [Count]",
    bugs: "Bugs [Count]",
    devHrs: "Development Hours [hrs]",
    testHrs: "Testing Hours [hrs]",
    critical: "Critical Defects Count",
    major: "Major Defects Count",
    highHrs: "High Severity Hours",
    highCount: "High Severity Count",
    medHrs: "Medium Severity Hours",
    medCount: "Medium Severity Count",
    lowHrs: "Low Severity Hours",
    lowCount: "Low Severity Count",
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const calc = () => {
    const {
      pages,
      bugs,
      devHrs,
      testHrs,
      critical,
      major,
      highHrs,
      highCount,
      medHrs,
      medCount,
      lowHrs,
      lowCount,
    } = data;

    return [
      {
        name: "Defect Density (Critical)",
        val: pages && critical ? (critical / pages).toFixed(2) : "-",
      },
      {
        name: "Defect Density (Total)",
        val: pages && bugs ? (bugs / pages).toFixed(2) : "-",
      },
      {
        name: "MTTF - High (hrs)",
        val: highHrs && highCount ? (highHrs / highCount).toFixed(2) : "-",
      },
      {
        name: "MTTF - Medium (hrs)",
        val: medHrs && medCount ? (medHrs / medCount).toFixed(2) : "-",
      },
      {
        name: "MTTF - Low (hrs)",
        val: lowHrs && lowCount ? (lowHrs / lowCount).toFixed(2) : "-",
      },
      {
        name: "Severity Ratio (Critical) %",
        val: bugs && critical ? ((critical / bugs) * 100).toFixed(2) + "%" : "-",
      },
      {
        name: "Severity Ratio (Major) %",
        val: bugs && major ? ((major / bugs) * 100).toFixed(2) + "%" : "-",
      },
      {
        name: "Defect Rate",
        val:
          bugs && devHrs && testHrs
            ? (bugs / (Number(devHrs) + Number(testHrs))).toFixed(2)
            : "-",
      },
      {
        name: "Defect Detection Rate",
        val: bugs && testHrs ? (bugs / testHrs).toFixed(2) : "-",
      },
    ];
  };

  const results = calc();

  return (
    <div className="container">
      <h1>QA Metric Calculator - Palash</h1>

      <div className="form">
        {Object.keys(data).map((key) => (
          <div className="input-group" key={key}>
            <label>{labels[key]}</label>
            <input type="number" name={key} value={data[key]} onChange={handleChange} />
          </div>
        ))}
      </div>

      <table>
        <thead>
          <tr>
            <th>Metric Name</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          {results.map((item, i) => (
            <tr key={i}>
              <td>{item.name}</td>
              <td>{item.val}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <footer>
        © 2025 All rights reserved by <strong>Palash Dutta Banik</strong>
      </footer>
    </div>
  );
}

export default App;
