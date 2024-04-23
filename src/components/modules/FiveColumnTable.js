import "../style/ChapterTitle.css";

function FiveColumnTable({ profileTitle, index, tableRows, item }) {
  return (
    <>
      <h5 style={{ marginTop: "20px" }}>{profileTitle}</h5>
      <table key={index}>
        <thead>
          <tr>
            <th>SLNO</th>
            <th>NAME</th>
            <th>DISTRICT</th>
            <th>PLACE</th>
            <th>YEAR</th>
          </tr>
        </thead>
        <tbody>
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
