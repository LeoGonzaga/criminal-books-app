import { JSX } from "react";
import "./styles.scss";

import { CASES } from "@src/constants/cases";

export const Home = (): JSX.Element => {
  const index = Math.floor(Math.random() * CASES.length);
  const current = CASES[index];

  return (
    <section className="container__home">
      <div className="content">
        <p className="case">#{current.caseNumber}</p>

        <p>
          <strong>Localização: </strong>
          {current.location}
        </p>
        <p>
          <strong>Vítima: </strong>
          {current.missingPerson}
        </p>
        <p>
          <strong>Visto pela última vez: </strong>
          {current.lastRecord}
        </p>

        <p>
          <strong>O que aconteceu: </strong>
        </p>
        <ul>
          {current.incident.map((item, index) => (
            <li key={index}>- {item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};
