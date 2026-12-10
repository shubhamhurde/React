import React from 'react'
import Card from './components/Card'

const App = () => {

const jobOpenings = [
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9T6w4q_qgyL9eWZWDiJpTX1oTEbHSSqHFug8S1Q8H_A&s=10",
    company: "Amazon",
    datePosted: "5 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSGAxmwkCKXPl026zLJcJcFZu6Rqqs4EeMguLhOjKfmg&s=10",
    company: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk-QAx3_pv1EjNiyRVsPhsSIZC88jdH--frNlkOUFqeg&s=10",
    company: "Microsoft",
    datePosted: "1 week ago",
    post: "Java Backend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ2WwEvTUHVPlvyQ2-TnGqUOloNMydpv5M9-73YQvjHg&s=10",
    company: "Apple",
    datePosted: "3 days ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6TvzDsHqm4fNs9P7LxArBAmKTHTHvP1sajbvCQCRXLw&s=10",
    company: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuNmqDeRLVGmGlyVodkl1Bkgfvl7YEVoIP6hI1NM_k2w&s=10",
    company: "Netflix",
    datePosted: "10 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_vD76f2ke3EEjecrZzQfASt2KRMz-8PvU7ULeeaCdqA&s=10",
    company: "NVIDIA",
    datePosted: "4 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTIeIRAC5mdG8_4fFzdjtcqZweXFIp0dEoFWE3J8xxMA&s=10",
    company: "Adobe",
    datePosted: "6 days ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$48/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3oty8n7SALHVTKTCmsJKjyhaZ2hyGPidreKWPw-B4Sw&s=10",
    company: "IBM",
    datePosted: "3 weeks ago",
    post: "Backend Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$52/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQsWPhH0SNi7X0RbsL6w9Tl--hPYaEdbrYhgFDxqiXhQ&s=10",
    company: "Salesforce",
    datePosted: "10 weeks ago",
    post: "Software Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Mumbai, India"
  }
];

  return (
    <div className='parent'>
       {jobOpenings.map(function(elem, idx){
         return <div key={idx}>
          <Card company={elem.company} brandLogo={elem.brandLogo} 
         datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1}
          tag2={elem.tag2} pay={elem.pay} location={elem.location} />
         </div>
       })}
    </div>
  )
}

export default App