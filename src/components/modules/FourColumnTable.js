import "../style/ChapterTitle.css";

function FourColumnTable({ pageTitle, pageText }) {
  return (
    <>
      <h5>{pageTitle}</h5>
      <div
        dangerouslySetInnerHTML={{
          __html: pageText,
        }}
      />
    </>
  );
}

export default FourColumnTable;
