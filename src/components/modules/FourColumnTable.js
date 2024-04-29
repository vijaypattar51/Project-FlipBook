import "../style/ChapterTitle.css";

function FourColumnTable({ profileTitle, index, tableRows, tableHeader }) {
function FourColumnTable({ profileTitle, index, tableRows,tableHeader }) {
  return (
    <>
      <h5 style={{ marginTop: "20px" }}>{profileTitle}</h5>

      <table key={index}>
      <thead>
          <tr>
            {tableHeader.map((item, rowIndex) => (
              <th key={rowIndex}>{item}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableRows &&
            tableRows.length > 0 &&
            tableRows.map((rowItem, rowIndex) => (
              <tr key={rowIndex}>
                <td>{rowItem.column1}</td>
                <td>{rowItem.column2}</td>
                <td>{rowItem.column3}</td>
                <td>{rowItem.column4}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </>
  );
}

export default FourColumnTable;
