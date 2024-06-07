import "../style/ChapterTitle.css";

function FiveColumnTable({ profileTitle, index, tableRows, tableHeader }) {
  return (
    <>
      <h5 style={{ marginTop: "20px" }}>{profileTitle}</h5>
      <table style={{ height: "400px" }} key={index}>
        <thead>
          <tr>
            {tableHeader.map((item, rowIndex) => (
              <th key={rowIndex}>{item}</th>
            ))}
          </tr>
        </thead>
        <tbody style={{ textAlign: "start" }}>
          {tableRows.map((rowItem, rowIndex) => (
            <tr key={rowIndex}>
              <td>{rowItem.column1}</td>
              <td>{rowItem.column2}</td>
              <td>{rowItem.column3}</td>
              <td>{rowItem.column4}</td>
              <td>{rowItem.column5}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default FiveColumnTable;
