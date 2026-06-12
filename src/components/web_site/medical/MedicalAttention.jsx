import doctorHome from '../../../assets/images/doctor_home.png'
import '../../../styles/medical-attention.css'

export default function MedicalAttention() {
  return (
    <section className="medical-attention" aria-labelledby="medical-attention-title">
      <div className="medical-attention__card">
        <h2 id="medical-attention-title" className="medical-attention__title">
          Atención médica
        </h2>

        <div className="medical-attention__body">
          <p className="medical-attention__text">
            Si tienes algún malestar o te sientes enfermo, no dudes en agendarte, nosotros te revisamos
          </p>

          <div className="medical-attention__doctor">
            <img
              src={doctorHome}
              alt="Doctor con bata blanca y estetoscopio"
              className="medical-attention__doctor-img"
              draggable="false"
            />
          </div>

          <a href="/servicios/cita-medica" className="medical-attention__cta">
            Agenda tu cita médica
          </a>
        </div>

        <div className="medical-attention__dots" aria-hidden="true">
          <span className="medical-attention__dot is-active" />
          <span className="medical-attention__dot" />
          <span className="medical-attention__dot" />
        </div>
      </div>
    </section>
  )
}
