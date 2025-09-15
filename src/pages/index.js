import React from "react";
function Card(props) {
  const {
    backgroundColor,
    backgroundColor2,
    backgroundColor3,
    backgroundColor4,
    backgroundColor5,
    backgroundColor6,
    backgroundColor7,
    name,
    lastname,
    image,
    flag,
    country,
    matches,
    goals,
    assists,
    passes,
    sports,
    badge,
    number,
    marginLeft,
    marginLeft2,
    borderColor,
    width,
    height,
  } = props;

  return (
    <div
      className="card"
      style={{ borderColor, marginLeft, background: backgroundColor }}
    >
      <div className="circle"></div>
      <div className="sport" style={{ background: backgroundColor4 }}>
        <p style={{ marginLeft: marginLeft2 }}>{sports}</p>
      </div>
      <div>
        <img src={image} className="image" />
      </div>

      <div
        className="statistics"
        style={{ background: backgroundColor4 }}
      ></div>
      <div style={{ background: backgroundColor2 }}>
        <img src="/stars.png" className="image2" />
        <span className="text" style={{ background: backgroundColor2 }}>
          Lorem Ipsum is of simply dummy text the printing Lorem Ipsum has been
          the industry's standard
        </span>
      </div>
      <div className="num" style={{ background: backgroundColor3 }}>
        <span id="num">{number}</span>
      </div>
      <div className="features">
        <span className="txt1">Speed</span>
        <span
          className="span1"
          style={{
            background: backgroundColor5,
          }}
        ></span>
        <span className="txt2">Strength</span>
        <span className="span2" style={{ background: backgroundColor6 }}></span>
        <span className="txt3">Endurance</span>
        <span className="span3" style={{ background: backgroundColor7 }}></span>
      </div>
      <div className="name" style={{ borderColor }}>
        <span id="name">
          {name} <span id="carter">{lastname}</span>
        </span>
      </div>
      <div>
        <img src={badge} className="badge" style={{ width, height }} />
        <img src={flag} className="flag" />
        <span id="flag">{country}</span>
      </div>
      <div>
        <span className="matches" style={{ borderColor }}>
          <span id="matches">Matches</span>
          <p className="numb1">{matches}</p>
        </span>
        <span className="goals" style={{ borderColor }}>
          <span id="goals">Goals</span>
          <p className="numb1">{goals}</p>
        </span>
        <span className="assists" style={{ borderColor }}>
          <span id="assists">Assists</span>
          <p className="numb1">{assists}</p>
        </span>
        <span className="passes" style={{ borderColor }}>
          <span id="passes">Passes</span>
          <p className="numb1">{passes}</p>
        </span>
      </div>
    </div>
  );
}
export default function Home() {
  return (
    <>
      <Card
        backgroundColor="linear-gradient(to right, #5b1ca8, #e8e0f3)"
        name="Sophia"
        lastname="Carter"
        image="/girl.png"
        number="7"
        country="France"
        flag="/france.png"
        badge="/pngwing.com.png"
        matches="200"
        goals="150"
        assists="210"
        passes="245"
        sports="AMERICAN FOOTBALL"
        marginLeft="150px"
      />
      <Card
        backgroundColor="linear-gradient(to right,rgb(7, 120, 21), #e8e0f3)"
        backgroundColor2="rgb(8, 54, 13"
        backgroundColor3="rgb(7, 120, 21)"
        backgroundColor4="rgb(8, 54, 13)"
        backgroundColor5="
        linear-gradient(to right,
        rgb(7, 120, 21)0%,
        rgb(7, 120, 21)75%,
      #e8e0f3 75%, #e8e0f3 100%)"
        backgroundColor6=" linear-gradient(to right,
        rgb(7, 120, 21)0%,
        rgb(7, 120, 21)50%,
      #e8e0f3 50%, #e8e0f3 100%)"
        backgroundColor7=" linear-gradient(to right,
        rgb(7, 120, 21)0%,
        rgb(7, 120, 21)90%,
      #e8e0f3 90%, #e8e0f3 100%)"
        borderColor="green"
        name="Olivia"
        lastname="Nathan"
        image="/girl2.png"
        number="13"
        country="France"
        flag="/france.png"
        badge="/—Pngtree—club football league sport team_6543953.png"
        matches="300"
        goals="220"
        assists="510"
        passes="300"
        sports="HOCKEY"
        marginLeft="660px"
        marginLeft2="30px"
        width="85px"
        height="75px"
      />
    </>
  );
}
