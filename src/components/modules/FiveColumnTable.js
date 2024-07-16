import "../style/ChapterTitle.css";
import "../style/FiveColumnTable.css";

function FiveColumnTable({
  profileTitle,
  index,
  tableRows,
  tableHeader,
  description,
  tableHeight = "400px",
}) {
  return (
    <>
      <h5 style={{ marginTop: "20px" }}>{profileTitle}</h5>
      {description && <p dangerouslySetInnerHTML={{ __html: description }} />}
      <table style={{ height: tableHeight }} key={index}>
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
              <td className="column1">{rowItem.column1}</td>
              <td className="column2">{rowItem.column2}</td>
              <td className="column3">{rowItem.column3}</td>
              <td className="column4">{rowItem.column4}</td>
              <td className="column5">{rowItem.column5}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default FiveColumnTable;
