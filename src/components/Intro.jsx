import React from 'react'

export default function Intro() {
  return (
    <section id="sobre-mi" className="card p-4 mb-4">
      <div className="row g-3 align-items-center">
        <div className="col-auto">
          <img
            src="https://preview.redd.it/how-do-i-style-my-hair-like-killua-v0-8krggcxitzud1.jpeg?width=1080&crop=smart&auto=webp&s=3fefe0434d2f01d3bdd67bd29f5fd30e43dae631"
            className="intro-photo"
          />
        </div>
        <div className="col">
          <h2>Rodrigo Villarroel</h2>
          <p>Estudiante de Informática en DuocUC</p>
          <p><strong>Tecnologías:</strong> React · Bootstrap · JavaScript</p>
        </div>
      </div>
    </section>
  );
}
