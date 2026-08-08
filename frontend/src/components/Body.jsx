import { useState } from 'react'
import '../styles/body.css'
import GaugeComponent from "react-gauge-component";

const Body = () => {
  const[file, setFile] = useState(null)
  const [info, setInfo] = useState("")
  const[description, setDescription] = useState(null)
  const[loading, setLoading] = useState(false)
  const[show, setShow] = useState(false)

  const getScoreColor = (score) => {
  if (score <= 40) return "#EA4228"; // Red
  if (score <= 70) return "#F5CD19"; // Yellow
  return "#5BE12C"; // Green
};

  const handleUpload = async()=>{
    setLoading(true)
    const formData = new FormData();
    formData.append("file", file);
    formData.append("text", info);
    const response = await fetch(`${import.meta.env.VITE_API_URL}/upload/uploadFile`,{
      method: 'POST',
      body:formData
    })
    const result = await response.json()
    if(result.success){
      console.log("success")
      console.log(result.analysis)
      setDescription(result.analysis)
      setLoading(false)
      setShow(true)
      // setInfo(result.analysis)

      }
    }

  // const handleAnalyze = async()=>{
  //   const response = await fetch('http://localhost:8080/upload/analyze',{
  //     method: 'POST',
  //     headers: {
  //   "Content-Type": "application/json"
  // },
  //     body: JSON.stringify({text:info})
  //   })
    
  // }
  
  return (
    <div className='body-box'>
      <div className='input-container'>
        <div className='input-box'>
          <h2>Your Resume:</h2>
          <input className='input' type='file' onChange={(e) => setFile(e.target.files[0])} />
        </div>
        <div className='textarea-box'>
          <h2>Job Description:</h2>
          <textarea placeholder="Paste your Job Description here...." className='textarea-input' rows={15} value={info} onChange={(e)=>setInfo(e.target.value)}></textarea>
          <br />
          <button className='button' onClick={handleUpload} >{loading ? "...analyzing" : "Analyze"}</button>
        </div>
      </div>

      {
        show ?       <div className='result'>
        {/* <div><textarea className='textarea' rows={15} value={description ? JSON.stringify(description, null, 2) : ""} onChange={(e)=>setDescription(e.target.value)} >{description}</textarea></div> */}
        <div className='match-score'>
          Your Score: {description?.Match_score}
          <GaugeComponent
            value={description?.Match_score || 0}
            minValue={0}
            maxValue={100}
            arc={{
            subArcs: [
              { limit: 40, color: "#EA4228" },
              { limit: 70, color: "#F5CD19" },
              { limit: 100, color: "#5BE12C" }
            ]
          }}
            labels={{
            valueLabel: {
              formatTextValue: value => `${value}%`,
              style: {
        fill: getScoreColor(description?.Match_score || 0),
      }
            }
          }}
          />
          </div>
        <div className='missing-skills'>Missing_skills: {description?.Missing_skills.map((item,index)=>(
          <div key={index} className='item' style={{background:"#EF4444"}}>{item}</div>
        ))}</div>
        <div className='matching-Skills'>Matching_skills: {description?.Matching_skills.map((item,index)=>(
          <div key={index} className='item' style={{background:"#22C55E"}}>{item}</div>
        ))}</div>
        <div className='ATS_keyword_gaps'>ATS_keyword_gaps: {description?.ATS_keyword_gaps.map((item,index)=>(
          <div key={index} className='item'  style={{background:"#F59E0B"}}>{item}</div>
        ))}</div>
        
        <div className='Recommended_skills_section'>Recommended_skills_section: {description?.Recommended_skills_section.map((item,index)=>(
          <div key={index} className='item' style={{background:"#3B82F6"}}>{item}</div>
        ))}</div>
        <div className='Suggested_projects_certifications'>Suggested_projects/certifications: {description?.Suggested_projects_certifications.map((item,index)=>(
          <div key={index} className='item'style={{background:"#14B8A6"}}>{item}</div>
        ))}</div>
        <div className='Resume_improvement_suggestions'>Resume_improvement_suggestions: {description?.Resume_improvement_suggestions.map((item,index)=>(
          <div key={index} className='para'style={{background:"#8B5CF6"}}>{item}</div>
        ))}</div>
        <div className='Interview_readiness_assessment'>Interview_readiness_assessment: {description?.Interview_readiness_assessment.map((item,index)=>(
          <div key={index} className='para'style={{background:"#8B5CF6"}}>{item}</div>
        ))}</div>
      </div> : ""
      }
      {/* <div className='result'>
        <div className='match-score'>
          Your Score: {description?.Match_score}
          <GaugeComponent
            value={description?.Match_score || 0}
            minValue={0}
            maxValue={100}
            arc={{
            subArcs: [
              { limit: 40, color: "#EA4228" },
              { limit: 70, color: "#F5CD19" },
              { limit: 100, color: "#5BE12C" }
            ]
          }}
            labels={{
            valueLabel: {
              formatTextValue: value => `${value}%`
            }
          }}
          />
          </div>
        <div className='missing-skills'>Missing_skills: {description?.Missing_skills.map((item,index)=>(
          <div key={index} className='item' style={{background:"#EF4444"}}>{item}</div>
        ))}</div>
        <div className='matching-Skills'>Matching_skills: {description?.Matching_skills.map((item,index)=>(
          <div key={index} className='item' style={{background:"#22C55E"}}>{item}</div>
        ))}</div>
        <div className='ATS_keyword_gaps'>ATS_keyword_gaps: {description?.ATS_keyword_gaps.map((item,index)=>(
          <div key={index} className='item'  style={{background:"#F59E0B"}}>{item}</div>
        ))}</div>
        
        <div className='Recommended_skills_section'>Recommended_skills_section: {description?.Recommended_skills_section.map((item,index)=>(
          <div key={index} className='item' style={{background:"#3B82F6"}}>{item}</div>
        ))}</div>
        <div className='Suggested_projects_certifications'>Suggested_projects/certifications: {description?.Suggested_projects_certifications.map((item,index)=>(
          <div key={index} className='item'style={{background:"#14B8A6"}}>{item}</div>
        ))}</div>
        <div className='Resume_improvement_suggestions'>Resume_improvement_suggestions: {description?.Resume_improvement_suggestions.map((item,index)=>(
          <div key={index} className='para'style={{background:"#8B5CF6"}}>{item}</div>
        ))}</div>
        <div className='Interview_readiness_assessment'>Interview_readiness_assessment: {description?.Interview_readiness_assessment.map((item,index)=>(
          <div key={index} className='para'style={{background:"#8B5CF6"}}>{item}</div>
        ))}</div>
      </div> */}
    </div>
  )
}

export default Body