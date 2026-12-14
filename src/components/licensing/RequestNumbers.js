export const REQUEST_NUMBER_FIELDS = [
  { key: 'request_number', label: "מס' בקשה", placeholder: 'מספר הבקשה ברשות הרישוי' },
  { key: 'online_request_number', label: "מס' בקשה לזמין", placeholder: 'מספר הבקשה ברישוי זמין' },
];

// The request's numbers, shown above every licensing stage (saved in application).
export default function RequestNumbers({ application, onChange }) {
  return (
    <div className="detail-section request-numbers">
      {REQUEST_NUMBER_FIELDS.map(f => (
        <label key={f.key} className="request-number-row">
          <span className="request-number-label">{f.label}</span>
          <input
            type="text"
            dir="ltr"
            value={application[f.key]}
            onChange={(e) => onChange({ [f.key]: e.target.value })}
            placeholder={f.placeholder}
          />
        </label>
      ))}
    </div>
  );
}
