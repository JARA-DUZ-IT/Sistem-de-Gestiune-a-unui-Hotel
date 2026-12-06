import { useState } from "react";
import { TIPURI_CAMERA } from "../constants.js";
import styles from "./RezervareForm.module.css";

const TITLU_MAX = 100;
const GOL = { titlu: "", tip: "single", pachet_id: null, efectuat: false };

export default function RezervareForm({
  pachete = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adauga rezervarea",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [titlu, setTitlu] = useState(initial.titlu);
  const [tip, setTip] = useState(initial.tip);
  const [pachetId, setPachetId] = useState(initial.pachet_id ?? null);
  const [efectuat, setEfectuat] = useState(initial.efectuat);
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    if (t === "") {
      return "Numele rezervarii este obligatoriu.";
    }
    if (t.length > TITLU_MAX) {
      return `Numele rezervarii poate avea maximum ${TITLU_MAX} caractere.`;
    }
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);

    try {
      await onSubmit({
        titlu: titlu.trim(),
        tip,
        pachet_id: pachetId,
        efectuat,
      });

      if (resetDupaSalvare) {
        setTitlu(GOL.titlu);
        setTip(GOL.tip);
        setPachetId(GOL.pachet_id);
        setEfectuat(GOL.efectuat);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      data-testid="form"
    >
      <label className={styles.field}>
        Nume rezervare
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: John Smith - Cam. 105"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label className={styles.field}>
        Tip camera
        <select
          value={tip}
          onChange={(e) => setTip(e.target.value)}
          data-testid="form-tip"
        >
          {TIPURI_CAMERA.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        Pachet
        <select
          value={pachetId ?? ""}
          onChange={(e) =>
            setPachetId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-pachet_id"
        >
          <option value="">Fara pachet</option>
          {pachete.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nume}
            </option>
          ))}
        </select>
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={efectuat}
            onChange={(e) => setEfectuat(e.target.checked)}
            data-testid="form-efectuat"
          />
          Check-in efectuat
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button
        className={styles.submit}
        type="submit"
        disabled={trimite}
        data-testid="form-submit"
      >
        {trimite ? "Se salveaza..." : submitLabel}
      </button>
    </form>
  );
}