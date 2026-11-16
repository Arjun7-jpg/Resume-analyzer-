import { FiCheck, FiFileText, FiTarget } from 'react-icons/fi'

function TermList({ title, terms, missing = false }) {
  return (
    <section className="term-section">
      <div className="term-heading">{title}<span>{terms.length} terms</span></div>
      {terms.length ? <div className="term-list">{terms.map((term) => <span className={`term-chip${missing ? ' missing' : ''}`} key={term}>{term}</span>)}</div> : <div className="term-empty">No terms found.</div>}
    </section>
  )
}

function AnalysisResults({ result }) {
  if (!result) {
    return <div className="empty-results"><div className="empty-illustration"><FiTarget /></div><h3>Your match report starts here</h3><p>Upload a resume and add the role description to see relevant strengths and gaps.</p></div>
  }

  const score = Math.max(0, Math.min(100, result.matchScore))
  return (
    <div className="results-ready">
      <div className="score-summary">
        <div className="score-ring" style={{ '--score-angle': `${score * 3.6}deg` }}><div className="score-value">{score}<span>%</span></div></div>
        <div className="score-copy"><h3>{score >= 75 ? 'Strong alignment' : score >= 45 ? 'Promising alignment' : 'Room to strengthen'}</h3><p>Resume keyword overlap with the job description. Use this as a guide, not a hiring prediction.</p></div>
      </div>
      <div className="stat-row">
        <div className="stat-box"><div className="stat-number">{result.matchedTerms.length}</div><div className="stat-label">Matching terms</div></div>
        <div className="stat-box"><div className="stat-number">{result.missingTerms.length}</div><div className="stat-label">Suggested terms</div></div>
      </div>
      <TermList title={<><FiCheck className="term-icon" />Found in your resume</>} terms={result.matchedTerms} />
      <TermList title="Not found in your resume" terms={result.missingTerms} missing />
      <div className="results-file"><FiFileText /><span>Analyzed document:</span><strong title={result.fileName}>{result.fileName}</strong></div>
      <p className="disclaimer">This report compares words in your documents. It does not evaluate experience quality or guarantee an interview.</p>
    </div>
  )
}

export default AnalysisResults