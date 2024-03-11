// import React from "react";
// import { Container, Row, Col } from "react-bootstrap";
// import Profilecard from "./Profilecard";

// const Fourimagegrid = () => {
//   const imageSource1 = "/Images/Trish.jpg";
//   const profileTitle1 = "John Doe - Special Title 1";
//   const cardWidth1 = "12rem";
//   const cardHeight1 = "95%";
  
//   const imageSource2 = "/Images/AnotherImage2.jpg";
//   const profileTitle2 = "Jane Doe - Special Title 2";
//   const cardWidth2 = "12rem";
//   const cardHeight2 = "95%";

//   const imageSource3 = "/Images/Trish.jpg";
//   const profileTitle3 = "John Doe - Special Title 1";
//   const cardWidth3 = "12rem";
//   const cardHeight3 = "95%";

//   const imageSource4 = "/Images/AnotherImage2.jpg";
//   const profileTitle4 = "Jane Doe - Special Title 2";
//   const cardWidth4 = "12rem";
//   const cardHeight4 = "95%";
  
//   return (
//     <Container>
//       <Row>
//         {/* First row */}
//         <Col md={6}>
//           <Profilecard
//             imageSource={imageSource1}
//             profileTitle={profileTitle1}
//             cardWidth={cardWidth1}
//             cardHeight={cardHeight1}
//           />
//         </Col>
//         <Col md={6}>
//           <Profilecard
//             imageSource={imageSource2}
//             profileTitle={profileTitle2}
//             cardWidth={cardWidth2}
//             cardHeight={cardHeight2}
//           />
//         </Col>
//       </Row>

//       <Row>
//         {/* Second row */}
//         <Col md={6}>
//           <Profilecard
//             imageSource={imageSource3}
//             profileTitle={profileTitle3}
//             cardWidth={cardWidth3}
//             cardHeight={cardHeight3}
//           />
//         </Col>
//         <Col md={6}>
//           <Profilecard
//             imageSource={imageSource4}
//             profileTitle={profileTitle4}
//             cardWidth={cardWidth4}
//             cardHeight={cardHeight4}
//           />
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default Fourimagegrid;


import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Profilecard from "./Profilecard";

const Fourimagegrid = ({ imageInfos = [] }) => {
  const totalImages = imageInfos.length;
  const isThreeImages = totalImages === 3;

  return (
    <Container>
      <Row>
        {imageInfos.slice(0, 2).map((info, index) => (
          <Col key={index} md={6}>
            <Profilecard
              imageSource={info.imageSource}
              profileTitle={info.profileTitle}
              cardWidth={info.cardWidth}
              cardHeight={info.cardHeight}
            />
          </Col>
        ))}
      </Row>
      
      {!isThreeImages && (
        
        <Row style={{ marginTop: "3rem" }}>
          {imageInfos.slice(2).map((info, index) => (
            <Col key={index} md={6}>
              <Profilecard
                imageSource={info.imageSource}
                profileTitle={info.profileTitle}
                cardWidth={info.cardWidth}
                cardHeight={info.cardHeight}
              />
            </Col>
          ))}
        </Row>
      )}
      {isThreeImages && (
        <Row style={{ marginTop: "5rem" }}>
          <Col md={{ span: 6, offset: 3 }}>
            <Profilecard
              imageSource={imageInfos[2].imageSource}
              profileTitle={imageInfos[2].profileTitle}
              cardWidth={imageInfos[2].cardWidth}
              cardHeight={imageInfos[2].cardHeight}
            />
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Fourimagegrid;
