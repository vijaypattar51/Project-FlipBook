import "../style/ChapterTitle.css";

function FourColumnTable({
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
        <tbody>
          {tableRows &&
            tableRows.length > 0 &&
            tableRows.map((rowItem, rowIndex) => (
              <tr key={rowIndex}>
                <td className="four-column1">{rowItem.column1}</td>
                <td className="four-column2">{rowItem.column2}</td>
                <td
                  className="four-column3"
                  style={{ width: "30px", paddingLeft: "1px" }}
                >
                  {rowItem.column3}
                </td>
                <td className="four-column4">{rowItem.column4}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </>
  );
}

export default FourColumnTable;
