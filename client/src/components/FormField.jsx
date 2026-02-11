export default function FormField({ label, type = "text", value, onChange, name, placeholder }) {
  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-[180px_1fr] md:items-center">
      <label className="label-box">{label}</label>
      <input
        className="input-box"
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  );
}
