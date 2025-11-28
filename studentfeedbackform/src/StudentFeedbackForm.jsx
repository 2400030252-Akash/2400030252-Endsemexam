import React, {useState} from "react";

export default function StudentFeedbackForm(){
  const [data,setData]=useState({name:"",email:"",course:"",rating:5,comments:""});
  const handle=(e)=>setData(s=>({...s,[e.target.name]: e.target.type==="number"? +e.target.value : e.target.value}));
  const submit=(e)=>{e.preventDefault(); console.log("Feedback submitted:",data); alert("Submitted — check console"); setData({name:"",email:"",course:"",rating:5,comments:""});}

  return (
    <form onSubmit={submit} className="max-w-md mx-auto mt-8 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">Student Feedback</h2>

      <label className="block text-sm">Name
        <input name="name" value={data.name} onChange={handle} required className="w-full mt-1 p-2 rounded border" />
      </label>

      <label className="block text-sm mt-3">Email
        <input name="email" value={data.email} onChange={handle} type="email" required className="w-full mt-1 p-2 rounded border" />
      </label>

      <label className="block text-sm mt-3">Course
        <input name="course" value={data.course} onChange={handle} className="w-full mt-1 p-2 rounded border" />
      </label>

      <label className="block text-sm mt-3">Rating (1-5)
        <input name="rating" value={data.rating} onChange={handle} type="number" min="1" max="5" className="w-24 mt-1 p-2 rounded border" />
      </label>

      <label className="block text-sm mt-3">Comments
        <textarea name="comments" value={data.comments} onChange={handle} rows={4} className="w-full mt-1 p-2 rounded border" />
      </label>

      <div className="flex justify-end mt-4">
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Send</button>
      </div>
    </form>
  );
}