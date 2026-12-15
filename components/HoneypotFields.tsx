export default function HoneypotFields() {
  return (
    <>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="agency-hp" aria-hidden="true">
        <label htmlFor="company">Company website</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
    </>
  )
}
