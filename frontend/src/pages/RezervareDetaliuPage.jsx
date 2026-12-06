import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import RezervareForm from "../components/RezervareForm.jsx";
import {
  deleteRezervare,
  fetchPachete,
  fetchRezervare,
  updateRezervare,
} from "../api.js";
import { ETICHETE_TIP } from "../constants.js";
import styles from "./RezervareDetaliuPage.module.css";

export default function RezervareDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [rezervare, setRezervare] = useState(null);
  const [pachete, setPachete] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;

    Promise.all([fetchRezervare(id), fetchPachete()])
      .then(([dateRezervare, datePachete]) => {
        if (!ignore) {
          setRezervare(dateRezervare);
          setPachete(datePachete);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSave(modificari) {
    const actualizata = await updateRezervare(rezervare.id, modificari);
    setRezervare(actualizata);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Stergi "${rezervare.titlu}"?`)) return;

    try {
      await deleteRezervare(rezervare.id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se incarca detaliile rezervarii...
      </p>
    );
  }

  if (error && !rezervare) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Rezervarea nu a putut fi incarcata: {error}
        </p>
        <Link to="/">Inapoi la rezervari</Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        ← Inapoi la rezervari
      </Link>

      {editare ? (
        <>
          <h2>Editeaza rezervarea</h2>
          <RezervareForm
            pachete={pachete}
            initial={rezervare}
            onSubmit={handleSave}
            submitLabel="Salveaza"
            resetDupaSalvare={false}
            arataStatus
          />
          <button
            type="button"
            className={styles.cancel}
            onClick={() => setEditare(false)}
          >
            Renunta
          </button>
        </>
      ) : (
        <>
          <h2
            className={rezervare.efectuat ? styles.done : undefined}
            data-testid="detail-title"
          >
            {rezervare.titlu}
          </h2>

          <div className={styles.fields}>
            <div>
              <span className={styles.label}>ID rezervare</span>
              <p>{rezervare.id}</p>
            </div>

            <div>
              <span className={styles.label}>Tip camera</span>
              <p>
                <span className={`badge badge-${rezervare.tip}`}>
                  {ETICHETE_TIP[rezervare.tip]}
                </span>
              </p>
            </div>

            <div>
              <span className={styles.label}>Pachet</span>
              <p>{rezervare.pachet_nume ?? "Fara pachet"}</p>
            </div>

            <div>
              <span className={styles.label}>Status</span>
              <p>
                {rezervare.efectuat ? "Check-in efectuat" : "In asteptare"}
              </p>
            </div>

            <div>
              <span className={styles.label}>Creat la</span>
              <p>{new Date(rezervare.created_at).toLocaleString("ro-RO")}</p>
            </div>
          </div>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.editBtn}
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editeaza
            </button>

            <button
              type="button"
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Sterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}