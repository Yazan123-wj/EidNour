import { useState } from 'react';

const SPECIAL_DATE = '14122023';

function DateGate({ onSuccess }) {
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const numericValue = event.target.value.replace(/\D/g, '').slice(0, 8);
    setDate(numericValue);

    if (error) {
      setError('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (date === SPECIAL_DATE) {
      onSuccess();
      return;
    }

    setError("That’s not the date I had in mind… try again ❤️");
  };

  return (
    <div className="date-gate" role="dialog" aria-modal="true" aria-labelledby="date-gate-title">
      <form className="date-gate__panel" onSubmit={handleSubmit}>
        <p className="date-gate__eyebrow">Private entrance</p>
        <h1 className="date-gate__title" id="date-gate-title">One more step...</h1>
        <p className="date-gate__subtitle">Enter our special date</p>

        <label className="date-gate__field">
          <span className="sr-only">Special date password</span>
          <input
            autoFocus
            inputMode="numeric"
            maxLength={8}
            onChange={handleChange}
            pattern="[0-9]*"
            placeholder="DDMMYYYY"
            type="text"
            value={date}
          />
        </label>

        <p className="date-gate__helper">A date that means everything.</p>

        {error && (
          <p className="date-gate__error" aria-live="polite">{error}</p>
        )}

        <button className="date-gate__button" type="submit">
          Open
        </button>
      </form>
    </div>
  );
}

export default DateGate;
